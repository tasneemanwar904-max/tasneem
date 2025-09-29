let btn = document.getElementById("submitBtn");
let popup = document.getElementById("popup");
let closeBtn = document.getElementById("closeBtn");

btn.onclick = function () {
  popup.style.display = "block";
}

closeBtn.onclick = function () {
  popup.style.display = "none";
}

window.onclick = function (e) {
  if (e.target == popup) {
    popup.style.display = "none";
  }
}
