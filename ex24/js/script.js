const status = document.querySelector("#plan-status");
document.querySelectorAll("[data-plan]").forEach((button) => {
  button.addEventListener("click", () => {
    status.textContent = `Bạn đã chọn gói ${button.dataset.plan}. Đây là bản minh họa, chưa gửi đăng ký.`;
  });
});
