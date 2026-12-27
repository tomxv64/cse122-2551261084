const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".dots button")];
const tabButtons = [...document.querySelectorAll(".tabs button")];
const tabPanel = document.querySelector("#tab-content");
let currentSlide = 0;

const tabContent = {
  intro: "Hành trình khám phá các danh thắng nổi tiếng Việt Nam với dịch vụ tiêu chuẩn 4 sao.",
  schedule: "Ngày 1: Hà Nội – Hạ Long. Ngày 2: Quảng Bình – Sơn Đoòng. Ngày 3: Cao Bằng – Bản Giốc.",
  cost: "Trọn gói 4.900.000đ/người (đã bao gồm vé tham quan, khách sạn và xe đưa đón).",
};

function showSlide(nextIndex) {
  currentSlide = (nextIndex + slides.length) % slides.length;

  slides.forEach((slide, index) => {
    const isActive = index === currentSlide;
    slide.classList.toggle("active", isActive);
    slide.hidden = !isActive;
  });

  dots.forEach((dot, index) => {
    const isActive = index === currentSlide;
    dot.classList.toggle("active", isActive);
    dot.setAttribute("aria-current", String(isActive));
  });
}

function showTab(button) {
  const tabName = button.dataset.tab;
  tabPanel.textContent = tabContent[tabName] ?? tabContent.intro;

  tabButtons.forEach((tabButton) => {
    const isActive = tabButton === button;
    tabButton.classList.toggle("active", isActive);
    tabButton.setAttribute("aria-pressed", String(isActive));
  });
}

document.querySelector(".prev").addEventListener("click", () => showSlide(currentSlide - 1));
document.querySelector(".next").addEventListener("click", () => showSlide(currentSlide + 1));

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => showSlide(index));
});

tabButtons.forEach((button) => {
  button.addEventListener("click", () => showTab(button));
});

showSlide(0);
showTab(tabButtons[0]);
