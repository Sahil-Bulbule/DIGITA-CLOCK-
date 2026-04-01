// Create clock container
const clock = document.createElement("div");

// Styling (Glass + Neon look)
clock.style.fontSize = "70px";
clock.style.fontWeight = "bold";
clock.style.fontFamily = "monospace";
clock.style.padding = "20px 40px";
clock.style.borderRadius = "20px";
clock.style.background = "rgba(255,255,255,0.05)";
clock.style.backdropFilter = "blur(10px)";
clock.style.color = "#00ffcc";
clock.style.textAlign = "center";
clock.style.boxShadow = "0 0 30px rgba(0,255,204,0.5)";
clock.style.transition = "all 0.3s ease";

// Body styling
document.body.style.margin = "0";
document.body.style.height = "100vh";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.background = "linear-gradient(135deg,#0f2027,#203a43,#2c5364)";

// Add to body
document.body.appendChild(clock);

let showColon = true;

// Update function
function updateClock() {
  const now = new Date();

  let h = now.getHours();
  let m = now.getMinutes();
  let s = now.getSeconds();

  let ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;

  // Format
  h = h < 10 ? "0" + h : h;
  m = m < 10 ? "0" + m : m;
  s = s < 10 ? "0" + s : s;

  // Blinking colon animation
  let colon = showColon ? ":" : " ";
  showColon = !showColon;

  clock.innerText = `${h}${colon}${m}${colon}${s} ${ampm}`;

  // 🔥 Pulse animation
  clock.style.transform = "scale(1.1)";
  clock.style.boxShadow = "0 0 50px rgba(0,255,204,0.9)";

  setTimeout(() => {
    clock.style.transform = "scale(1)";
    clock.style.boxShadow = "0 0 30px rgba(0,255,204,0.5)";
  }, 200);
}

// Run every second
setInterval(updateClock, 1000);
updateClock();