const expressionDisplay = document.querySelector("#expression");
const resultDisplay = document.querySelector("#result");
const keys = document.querySelector(".keys");
let expression = "";

const precedence = { "+": 1, "-": 1, "*": 2, "/": 2, "%": 2, neg: 3 };

function tokenize(source) {
  const normalized = source
    .replaceAll("×", "*")
    .replaceAll("÷", "/")
    .replaceAll("−", "-")
    .replace(/\s+/g, "");
  const tokens = normalized.match(/(?:\d+(?:\.\d*)?|\.\d+)|[()+*/%-]/g) ?? [];

  if (tokens.join("") !== normalized) {
    throw new Error("Biểu thức có ký tự không hợp lệ.");
  }
  return tokens;
}

function toPostfix(tokens) {
  const output = [];
  const operators = [];
  let previousToken = "";

  tokens.forEach((token) => {
    if (/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(token)) {
      output.push(Number(token));
      previousToken = "number";
      return;
    }

    if (token === "(") {
      operators.push(token);
      previousToken = "open";
      return;
    }

    if (token === ")") {
      while (operators.length && operators.at(-1) !== "(") {
        output.push(operators.pop());
      }
      if (operators.pop() !== "(") {
        throw new Error("Thiếu dấu mở ngoặc.");
      }
      previousToken = "number";
      return;
    }

    const operator = token === "-"
      && (!previousToken || previousToken === "open" || previousToken === "operator")
      ? "neg"
      : token;

    while (
      operators.length
      && operators.at(-1) !== "("
      && precedence[operators.at(-1)] >= precedence[operator]
    ) {
      output.push(operators.pop());
    }

    operators.push(operator);
    previousToken = "operator";
  });

  while (operators.length) {
    const operator = operators.pop();
    if (operator === "(") {
      throw new Error("Thiếu dấu đóng ngoặc.");
    }
    output.push(operator);
  }

  return output;
}

function evaluatePostfix(tokens) {
  const values = [];

  tokens.forEach((token) => {
    if (typeof token === "number") {
      values.push(token);
      return;
    }

    if (token === "neg") {
      if (!values.length) throw new Error("Thiếu số để tính.");
      values.push(-values.pop());
      return;
    }

    if (values.length < 2) throw new Error("Biểu thức chưa hoàn chỉnh.");
    const right = values.pop();
    const left = values.pop();

    const operations = {
      "+": () => left + right,
      "-": () => left - right,
      "*": () => left * right,
      "/": () => left / right,
      "%": () => left % right,
    };

    if (token === "/" && right === 0) {
      throw new Error("Không thể chia cho 0.");
    }

    values.push(operations[token]());
  });

  if (values.length !== 1 || !Number.isFinite(values[0])) {
    throw new Error("Biểu thức chưa hợp lệ.");
  }
  return Number(values[0].toPrecision(10));
}

function calculate(source) {
  return evaluatePostfix(toPostfix(tokenize(source)));
}

function renderExpression() {
  expressionDisplay.textContent = expression || "0";
}

function renderResult(value) {
  resultDisplay.textContent = String(value);
}

function clearCalculator() {
  expression = "";
  renderExpression();
  renderResult("0");
}

function appendValue(value) {
  expression += value;
  renderExpression();
}

function showCalculation() {
  try {
    renderResult(calculate(expression));
  } catch (error) {
    renderResult(error.message || "Biểu thức chưa hợp lệ.");
  }
}

keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.action === "clear") {
    clearCalculator();
  } else if (button.dataset.action === "equals") {
    showCalculation();
  } else {
    appendValue(button.dataset.value);
  }
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9().%+*/-]$/.test(event.key)) {
    appendValue(event.key);
  } else if (event.key === "Enter") {
    event.preventDefault();
    showCalculation();
  } else if (event.key === "Escape") {
    clearCalculator();
  } else if (event.key === "Backspace") {
    expression = expression.slice(0, -1);
    renderExpression();
  }
});
