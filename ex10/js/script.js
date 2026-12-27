const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.reportValidity()) {
    status.textContent = "Vui lòng kiểm tra lại các trường được yêu cầu.";
    return;
  }

  const name = form.elements.name.value.trim();
  status.textContent = `Cảm ơn ${name}. Thông tin đã được kiểm tra trên trình duyệt.`;
});

form.addEventListener("reset", () => {
  status.textContent = "";
});
