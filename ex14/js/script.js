const places = [
  {
    name: "Vịnh Hạ Long",
    description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    image: "images/1-vinh-ha-long.svg",
  },
  {
    name: "Hang Sơn Đoòng",
    description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    image: "images/2-son-doong.svg",
  },
  {
    name: "Thác Bản Giốc",
    description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    image: "images/3-thac-ban-gioc.svg",
  },
  {
    name: "Fansipan",
    description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
    image: "images/4-fansipan.svg",
  },
  {
    name: "Đồng bằng sông Cửu Long",
    description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    image: "images/5-mekong.svg",
  },
  {
    name: "Động Phong Nha",
    description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    image: "images/6-phong-nha.svg",
  },
];

function createWonder(place, index) {
  const article = document.createElement("article");
  article.className = "wonder";

  const image = document.createElement("img");
  image.src = place.image;
  image.alt = `Minh họa ${place.name}`;
  image.width = 320;
  image.height = 200;

  const content = document.createElement("div");
  const heading = document.createElement("h2");
  heading.textContent = `${index + 1}. ${place.name}`;

  const description = document.createElement("p");
  description.textContent = place.description;

  content.append(heading, description);
  article.append(image, content);
  return article;
}

const wonderList = document.querySelector("#wonders");
wonderList.replaceChildren(...places.map(createWonder));
