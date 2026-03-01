let link = document.querySelector("a");
let colors = {
  white: "#e3d9d1",
  accent: "#cd432d",
  black1: "#262626",
  black2: "#1b1b1b",
  black3: "#0c0b0b",
};

console.log(link);
console.dir(link);

link.href = "https://neovim.io";
link.setAttribute("href", "https://www.vim.org");
link.style.color = colors["accent"];

let image = document.querySelector("img");
console.log(image);
image.setAttribute(
  "src",
  "https://upload.wikimedia.org/wikipedia/en/a/a9/Example.jpg",
);
// image.removeAttribute("src");
image.removeAttribute("alt");
image.style.borderRadius = "1rem";
console.log(image);

let herohead = Array.from(document.getElementsByClassName("hero-head"));
console.log(herohead);
herohead.forEach((element) => {
  element.style.border = "2px solid black";
  element.style.padding = "1rem";
  element.style.margin = "1rem";
  element.style.display = "flex";
  element.style.flexDirection = "row";
  element.style.alignItems = "center";
  element.style.justifyContent = "space-around";
  element.style.borderRadius = "1rem";
  element.style.backgroundColor = colors["black2"];
});
herohead[1].style.backgroundColor = "transparent";

let heading = document.querySelector("h1");
heading.innerText = "Hello!";
heading.style = "font-style: italic; font-size: 2rem;";
heading.style.color = colors["white"];
heading.style.display = "none";
// link.style.display = "none";

document.body.style.backgroundColor = colors["black3"];

let newHead = document.createElement("h1");
newHead.textContent = "Hello, world!";
newHead.style.color = colors["white"];
// document.body.append(newHead);
// document.body.prepend(newHead);

// Removing an element
let newPara = document.createElement("p");
newPara.textContent = "Hello, World!";
newPara.style.color = colors["white"];
// let p = document.querySelector('div').prepend(newPara);
// newPara.remove();
//

document.querySelector("div").prepend(newHead);
newHead.style.fontStyle = "italic";
newHead.style.textTransform = "capitalize";
newHead.style.fontFamily = "Gilroy";
newHead.classList.add("hey");
