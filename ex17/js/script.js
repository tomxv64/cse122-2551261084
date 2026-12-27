const form = document.querySelector("#signup");
const fields = {
  name: document.querySelector("#name"),
  email: document.querySelector("#email"),
  password: document.querySelector("#password"),
  confirm: document.querySelector("#confirm"),
};
const successMessage = document.querySelector("#success");
let showAllErrors = false;

function getFieldErrors() {
  return {
    name: fields.name.value.trim().length >= 2
      ? ""
      : "Họ tên cần ít nhất 2 ký tự.",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim())
      ? ""
      : "Email chưa đúng định dạng.",
    password: fields.password.value.length >= 8
      ? ""
      : "Mật khẩu cần ít nhất 8 ký tự.",
    confirm: fields.confirm.value === fields.password.value && fields.confirm.value
      ? ""
      : "Mật khẩu xác nhận chưa khớp.",
  };
}

function renderFieldErrors(errors) {
  Object.entries(fields).forEach(([name, input]) => {
    const message = errors[name];
    const shouldShow = showAllErrors || input.dataset.touched === "true";
    const errorText = shouldShow ? message : "";

    input.classList.toggle("ok", shouldShow && !message);
    input.classList.toggle("error", Boolean(errorText));
    input.setAttribute("aria-invalid", String(Boolean(errorText)));
    input.nextElementSibling.textContent = errorText;
  });
}

function validateForm() {
  const errors = getFieldErrors();
  renderFieldErrors(errors);
  return Object.values(errors).every((message) => !message);
}

Object.values(fields).forEach((input) => {
  input.addEventListener("input", () => {
    input.dataset.touched = "true";
    successMessage.textContent = "";
    validateForm();
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  showAllErrors = true;

  if (validateForm()) {
    successMessage.textContent = "Đăng ký thành công!";
  } else {
    successMessage.textContent = "Vui lòng sửa các trường được đánh dấu.";
    Object.values(fields).find((input) => input.getAttribute("aria-invalid") === "true")?.focus();
  }
});
