import "./styles.css";

const yearEl = document.getElementById("current-year");
const copyButtons = document.querySelectorAll(".copy-btn");
const dzndWatermark = document.querySelector(".dznd-watermark");
const dzndLogoEl = dzndWatermark?.querySelector("[data-dznd-logo]") ?? null;

if (dzndWatermark && dzndLogoEl) {
  const logoUrl = dzndWatermark.dataset.dzndLogoUrl?.trim();
  const logoAlt =
    dzndWatermark.dataset.dzndLogoAlt?.trim() || "DZND watermark logo";

  if (logoUrl) {
    dzndLogoEl.alt = logoAlt;
    dzndLogoEl.src = logoUrl;
    dzndLogoEl.hidden = false;
    dzndLogoEl.addEventListener("error", () => {
      dzndLogoEl.hidden = true;
      dzndLogoEl.removeAttribute("src");
    });
  } else {
    dzndLogoEl.remove();
  }
}

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

if (copyButtons.length) {
  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const text = button.getAttribute("data-copy");
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
        button.textContent = "Copied";
        setTimeout(() => {
          button.textContent = "Copy";
        }, 1200);
      } catch {
        button.textContent = "Failed";
        setTimeout(() => {
          button.textContent = "Copy";
        }, 1200);
      }
    });
  });
}

// Hero particle effect with subtle velocity drift.
const canvas = document.getElementById("particles-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;
const particles = [];
const PARTICLE_COUNT = 58;

function fitCanvas() {
  if (!canvas || !ctx) return;
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(rect.width * ratio);
  canvas.height = Math.floor(rect.height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function seedParticles() {
  if (!canvas) return;
  particles.length = 0;
  const rect = canvas.getBoundingClientRect();
  for (let i = 0; i < PARTICLE_COUNT; i += 1) {
    particles.push({
      x: Math.random() * rect.width,
      y: Math.random() * rect.height,
      r: Math.random() * 2.1 + 0.5,
      dx: (Math.random() - 0.5) * 0.55,
      dy: (Math.random() - 0.5) * 0.55,
      warm: Math.random() > 0.42,
    });
  }
}

function drawParticles() {
  if (!canvas || !ctx) return;
  const rect = canvas.getBoundingClientRect();
  ctx.clearRect(0, 0, rect.width, rect.height);

  for (const p of particles) {
    p.x += p.dx;
    p.y += p.dy;

    if (p.x < -8 || p.x > rect.width + 8) p.dx *= -1;
    if (p.y < -8 || p.y > rect.height + 8) p.dy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.warm ? "rgba(255, 180, 0, 0.7)" : "rgba(78, 203, 255, 0.65)";
    ctx.fill();
  }

  requestAnimationFrame(drawParticles);
}

if (canvas && ctx) {
  fitCanvas();
  seedParticles();
  drawParticles();

  window.addEventListener("resize", () => {
    fitCanvas();
    seedParticles();
  });
}
