const switchButton = document.querySelector("#switch");
const status = document.querySelector("#status");
const storageKey = "exercise-22-theme";

function setTheme(isDark) {
  document.body.classList.toggle("toi", isDark);
  switchButton.setAttribute("aria-checked", String(isDark));
  status.textContent = `Đang dùng giao diện ${isDark ? "tối" : "sáng"}.`;
}

let startsDark = true;
try {
  const savedTheme = window.localStorage.getItem(storageKey);
  if (savedTheme !== null) startsDark = savedTheme === "dark";
} catch {
  // Trang vẫn hoạt động nếu trình duyệt chặn lưu trữ cục bộ.
}

setTheme(startsDark);
switchButton.addEventListener("click", () => {
  const isDark = switchButton.getAttribute("aria-checked") !== "true";
  setTheme(isDark);

  try {
    window.localStorage.setItem(storageKey, isDark ? "dark" : "light");
  } catch {
    // Việc đổi giao diện không phụ thuộc vào bộ nhớ cục bộ.
  }
});
