const logo = document.querySelector(".navbar .logo");
const menu = document.querySelector(".navbar .menu");

logo.addEventListener("click", () => {
  menu.style.display = (menu.style.display === "flex") ? "none" : "flex";
});

  