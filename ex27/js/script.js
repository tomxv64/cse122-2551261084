const dialog = document.querySelector("#modal");
const title = document.querySelector("#modal-title");
const description = document.querySelector("#modal-body");

function openDetails(button) {
  title.textContent = button.dataset.title;
  description.textContent = button.dataset.info;
  dialog.showModal();
}

document.querySelectorAll(".detail").forEach((button) => {
  button.addEventListener("click", () => openDetails(button));
});

document.querySelectorAll("#close, #close-footer").forEach((button) => {
  button.addEventListener("click", () => dialog.close());
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
