const previewImage = document.querySelector("#preview-image");
const filterStatus = document.querySelector("#filter-status");
const filterButtons = document.querySelectorAll("[data-filter]");

function selectFilter(selectedButton) {
  const filter = selectedButton.dataset.filter;
  const label = selectedButton.textContent.trim();

  previewImage.style.filter = filter === "none" ? "" : filter;
  filterStatus.textContent = `Bộ lọc hiện tại: ${label.toLocaleLowerCase("vi")}`;

  filterButtons.forEach((button) => {
    const isSelected = button === selectedButton;
    button.classList.toggle("active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => selectFilter(button));
});
