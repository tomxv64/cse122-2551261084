const clock = document.querySelector("#time");
const greeting = document.querySelector("#greeting");

function getGreeting(hour) {
  if (hour < 12) return "Chào buổi sáng";
  if (hour < 18) return "Chào buổi chiều";
  return "Chào buổi tối";
}

function renderClock() {
  const now = new Date();
  const hour = now.getHours();
  const digits = [hour, now.getMinutes(), now.getSeconds()]
    .flatMap((value) => String(value).padStart(2, "0").split(""));

  clock.replaceChildren();
  clock.setAttribute(
    "aria-label",
    `Bây giờ là ${String(hour).padStart(2, "0")} giờ ${String(now.getMinutes()).padStart(2, "0")} phút ${String(now.getSeconds()).padStart(2, "0")} giây`,
  );

  digits.forEach((digit, index) => {
    if (index === 2 || index === 4) {
      const colon = document.createElement("img");
      colon.className = "colon";
      colon.src = "images/haicham.svg";
      colon.alt = "";
      colon.setAttribute("aria-hidden", "true");
      clock.append(colon);
    }

    const image = document.createElement("img");
    image.src = `images/0${digit}.svg`;
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    clock.append(image);
  });

  greeting.textContent = getGreeting(hour);
}

renderClock();
window.setInterval(renderClock, 1000);
