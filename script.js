let sideMenu = document.querySelector(".header__nav-btns-menu")
let menu = document.querySelector(".sideBar");
let header = document.querySelector(".header")
sideMenu.addEventListener("click", function () {
  menu.classList.toggle("toggleBar");
  header.classList.toggle("overFlow")

})