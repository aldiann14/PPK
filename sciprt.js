
function gantiText() {
  const random = Math.floor(Math.random() * teks.length);
  document.getElementById("text").innerText = teks[random];
}