const form = document.querySelector("#club");
const result = document.querySelector("#ketQua");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const studentName = form.elements.hoTen.value.trim();
  const studentCode = form.elements.maSv.value.trim();
  const className = form.elements.lop.value;

  result.textContent = `Đăng ký thành công: ${studentName} (${studentCode} – ${className}).`;
  result.classList.remove("d-none");
});

form.addEventListener("reset", () => {
  result.textContent = "";
  result.classList.add("d-none");
});
