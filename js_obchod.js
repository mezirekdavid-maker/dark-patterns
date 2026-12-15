// ----- falešný odpočet -----
var seconds = 600;
var timer = document.getElementById("timer");

setInterval(function () {
  seconds--;
  if (seconds < 0) {
    seconds = 600; // po nule se odpočet vrátí na začátek
  }
  var min = Math.floor(seconds / 60);
  var sec = seconds % 60;
  if (sec < 10) {
    sec = "0" + sec;
  }
  timer.textContent = min + ":" + sec;
}, 1000);

// ----- falešné "poslední kusy" -----
setInterval(function () {
  document.getElementById("stock").textContent = Math.random() < 0.5 ? 1 : 2;
}, 4000);

// ----- košík se skrytými poplatky -----
var total = 199;
var lines = document.getElementById("lines");

function addLine(text, price) {
  var li = document.createElement("li");
  li.textContent = text + " - " + price + " Kč";
  lines.appendChild(li);
  total = total + price;
  document.getElementById("total").textContent = total + " Kč";
}

document.getElementById("add").addEventListener("click", function () {
  var cart = document.getElementById("cart");
  if (!cart.hidden) {
    return;
  }
  cart.hidden = false;
  addLine("Ponožka Premium", 0);
  setTimeout(function () { addLine("Poplatek za klikání", 29); }, 1500);
  setTimeout(function () { addLine("Příplatek za vzduch v balíčku", 49); }, 3000);
  setTimeout(function () { addLine("Doručení (nejde odebrat)", 119); }, 4500);
});

var popup = document.getElementById("popup");

document.getElementById("pay").addEventListener("click", function () {
  popup.classList.add("show");
});

document.getElementById("yes").addEventListener("click", function () {
  popup.classList.remove("show");
  alert("Sleva aktivována! (a přihlásili jste se k 14 newsletterům)");
});

document.getElementById("no").addEventListener("click", function (e) {
  e.preventDefault();
  popup.classList.remove("show");
  alert("Dobře, zůstaňte chudý.");
});