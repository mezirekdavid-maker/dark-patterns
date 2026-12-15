e
var burger = document.getElementById("burger");
var menu = document.getElementById("menu");

burger.addEventListener("click", function () {
  menu.classList.toggle("open");
});


document.getElementById("terms").addEventListener("click", function (e) {
  e.preventDefault();
  alert("Používáním tohoto webu souhlasíte s tím, že dlužíte autorovi kávu.");
});