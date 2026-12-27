const form = document.querySelector("#date-form");
const dayInput = form.elements.day;
const monthInput = form.elements.month;
const yearInput = form.elements.year;
const dayError = document.querySelector("#date-error");

const monthNames = [
  "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4",
  "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8",
  "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12",
];
const weekdayNames = [
  "Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư",
  "Thứ năm", "Thứ sáu", "Thứ bảy",
];

function renderCalendar(date) {
  document.querySelector("#year").textContent = date.getFullYear();
  document.querySelector("#month").textContent = monthNames[date.getMonth()];
  document.querySelector("#day").textContent = date.getDate();
  document.querySelector("#weekday").textContent = weekdayNames[date.getDay()];
}

function renderGreeting() {
  const hour = new Date().getHours();
  const greeting = hour < 12
    ? "Chào buổi sáng!"
    : hour < 18
      ? "Chào buổi chiều!"
      : "Chào buổi tối!";

  document.querySelector("#greeting").textContent = greeting;
}

function fillDateForm(date) {
  dayInput.value = date.getDate();
  monthInput.value = date.getMonth() + 1;
  yearInput.value = date.getFullYear();
}

function createLocalDate(year, month, day) {
  const date = new Date(0);
  date.setHours(12, 0, 0, 0);
  date.setFullYear(year, month - 1, day);
  return date;
}

function showDateError(message) {
  dayError.textContent = message;
  dayInput.setCustomValidity(message);
  dayInput.reportValidity();
}

function handleDateSubmit(event) {
  event.preventDefault();
  dayError.textContent = "";
  dayInput.setCustomValidity("");

  if (!form.reportValidity()) {
    return;
  }

  const day = Number(dayInput.value);
  const month = Number(monthInput.value);
  const year = Number(yearInput.value);

  if (![day, month, year].every(Number.isInteger)) {
    showDateError("Vui lòng nhập ngày, tháng và năm là số nguyên.");
    return;
  }

  const date = createLocalDate(year, month, day);
  const isSameDate = date.getFullYear() === year
    && date.getMonth() === month - 1
    && date.getDate() === day;

  if (!isSameDate) {
    showDateError("Ngày này không tồn tại. Hãy kiểm tra lại ngày và tháng.");
    return;
  }

  renderCalendar(date);
  fillDateForm(date);
}

function clearDateError() {
  dayInput.setCustomValidity("");
  dayError.textContent = "";
}

const today = new Date();
renderCalendar(today);
renderGreeting();
fillDateForm(today);
form.addEventListener("submit", handleDateSubmit);
form.addEventListener("input", clearDateError);
