// ----- cookie okno -----
var popup = document.getElementById("popup");
var step1 = document.getElementById("step1");
var step2 = document.getElementById("step2");
var step3 = document.getElementById("step3");
var clicks = 0;

function showStep(n) {
  step1.hidden = n != 1;
  step2.hidden = n != 2;
  step3.hidden = n != 3;
}

document.getElementById("open-popup").addEventListener("click", function () {
  clicks = 0;
  showStep(1);
  popup.classList.add("show");
});

// souhlasit jde na jedno kliknutí
document.getElementById("accept").addEventListener("click", function () {
  document.getElementById("result").textContent = "Souhlasili jste na první klik. Snadné, že?";
  showStep(3);
});

// odmítnout chce víc kroků
document.getElementById("settings").addEventListener("click", function (e) {
  e.preventDefault();
  clicks++;
  showStep(2);
});

document.getElementById("save").addEventListener("click", function () {
  document.getElementById("result").textContent = "Uloženo. Většina sledování ale zůstala zapnutá. 😉";
  showStep(3);
});

document.getElementById("close").addEventListener("click", function () {
  popup.classList.remove("show");
});


var zone = document.getElementById("zone");
var runaway = document.getElementById("runaway");
var msg = document.getElementById("msg");
var escapes = 0;

function runAway() {

  if (escapes >= 6) {
    runaway.textContent = "Dobře, klikni";
    return;
  }
  escapes++;
  var maxX = zone.clientWidth - runaway.offsetWidth;
  var maxY = zone.clientHeight - runaway.offsetHeight;
  runaway.style.left = Math.random() * maxX + "px";
  runaway.style.top = Math.random() * maxY + "px";
  msg.textContent = "Ups, utekl jsem! (" + escapes + ")";
}

runaway.addEventListener("mouseover", runAway);
runaway.addEventListener("touchstart", function (e) {
  if (escapes < 6) {
    e.preventDefault();
    runAway();
  }
});
runaway.addEventListener("click", function () {
  if (escapes >= 6) {
    msg.textContent = "Odběr zrušen. Bylo to náročné, co?";
  }
});