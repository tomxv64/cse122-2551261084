import { places } from "./places.js";

const wonderList = document.querySelector("#wonders");
const scriptStatus = document.querySelector("#script-status");

const createWonder = (place, index) => {
  const article = document.createElement("article");
  article.className = "wonder";

  const image = document.createElement("img");
  image.src = place.image;
  image.alt = `Minh họa ${place.name}`;
  image.width = 320;
  image.height = 150;
  image.loading = "lazy";
  image.decoding = "async";

  const content = document.createElement("div");
  const heading = document.createElement("h3");
  heading.textContent = `${index + 1}. ${place.name}`;

  const description = document.createElement("p");
  description.textContent = place.description;

  content.append(heading, description);
  article.append(image, content);
  return article;
};

wonderList.replaceChildren(
  ...places.map((place, index) => createWonder(place, index)),
);
scriptStatus.hidden = true;
