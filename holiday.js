document.getElementById("year").textContent = new Date().getFullYear();

const snowfall = document.getElementById("snowfall");
const flakes = [".", "*"];
function makeFlake() {
  const f = document.createElement("div");
  f.className = "snowflake";
  f.innerHTML = flakes[(Math.random() * flakes.length) | 0];
  f.style.left = Math.random() * 100 + "vw";
  f.style.animationDuration = Math.random() * 3 + 4 + "s";
  f.style.fontSize = Math.random() * 0.8 + 0.8 + "em";
  f.style.opacity = Math.random() * 0.7 + 0.3;
  snowfall.appendChild(f);
  setTimeout(() => f.remove(), 8000);
}
setInterval(makeFlake, 120);

function createLightRow(id, top = true) {
  const c = document.getElementById(id);
  const w = c.parentElement.offsetWidth;
  const spacing = 30;
  const cnt = Math.max(8, Math.floor(w / spacing) + 1);
  const colors = ["#ff3b30", "#ffcc00", "#34c759", "#007aff", "#ff2d92"];
  const base = top ? 14 : 18,
    varr = top ? 10 : 12;
  c.innerHTML = "";
  for (let i = 0; i < cnt; i++) {
    const l = document.createElement("div");
    l.className = "light";
    const x = (w / (cnt - 1)) * i;
    const sag = base + Math.sin(i * 0.7) * varr;
    const y = top ? sag : 60 - sag;
    l.style.left = x + "px";
    l.style.top = y + "px";
    l.style.color = colors[i % colors.length];
    l.style.animationDelay = Math.random() * 1.5 + "s";
    c.appendChild(l);
  }
}
function update() {
  createLightRow("topLights", true);
  createLightRow("bottomLights", false);
}
let t;
window.addEventListener("resize", () => {
  clearTimeout(t);
  t = setTimeout(update, 100);
});
window.addEventListener("load", update);
