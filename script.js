// --- Neon snake trail animation ---
document.addEventListener("mousemove", (e) => {
  const line = document.createElement("div");
  line.classList.add("line");

  // random rotation for variety
  const rotation = Math.random() * 360;
  line.style.transform = `rotate(${rotation}deg)`;

  // set position
  line.style.left = e.pageX + "px";
  line.style.top = e.pageY + "px";

  document.body.appendChild(line);

  // remove after animation ends
  setTimeout(() => {
    line.remove();
  }, 1000);
});

// --- Toggle button ---
const toggleBtn = document.querySelector(".toggle-btn");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("light-mode");
  toggleBtn.textContent = body.classList.contains("light-mode") ? "☀️" : "🌙";
});
