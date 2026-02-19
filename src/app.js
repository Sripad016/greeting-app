const nameInput = document.getElementById("name-input");
const greetButton = document.getElementById("greet-button");
const greeting = document.getElementById("greeting");
const backgroundLayer = document.getElementById("background-layer");

let clearCurrentAnimation = null;

function setGreeting() {
  const raw = nameInput.value.trim();
  const name = raw.length ? raw : "Friend";

  greeting.innerHTML = `Hello <span class="name">${escapeHtml(name)}</span>`;
  greeting.classList.remove("hidden");
  greeting.classList.remove("fade-in");

  // Force reflow to restart animation
  void greeting.offsetWidth;
  greeting.classList.add("fade-in");
}

function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

function resetBackgroundLayer() {
  if (typeof clearCurrentAnimation === "function") {
    clearCurrentAnimation();
  }
  backgroundLayer.innerHTML = "";
  clearCurrentAnimation = null;
}

function playConfettiAnimation() {
  resetBackgroundLayer();

  const duration = 2200;
  const particleCount = 80;
  const width = window.innerWidth;

  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";

    const size = 6 + Math.random() * 8;
    const left = Math.random() * width;
    const delay = Math.random() * 0.7;
    const hue = 180 + Math.random() * 150;
    const saturation = 70 + Math.random() * 25;

    particle.style.width = `${size}px`;
    particle.style.height = `${size * (0.8 + Math.random() * 0.7)}px`;
    particle.style.left = `${left}px`;
    particle.style.top = "-20px";
    particle.style.background = `linear-gradient(135deg, hsl(${hue}, ${saturation}%, 60%), hsl(${hue}, ${saturation}%, 75%))`;
    particle.style.transformOrigin = "center";
    particle.style.animation = `confettiFall ${1.4 + Math.random() * 0.8}s ease-out ${delay}s forwards`;

    backgroundLayer.appendChild(particle);
  }

  const timeoutId = window.setTimeout(() => {
    backgroundLayer.innerHTML = "";
    if (clearCurrentAnimation === clear) {
      clearCurrentAnimation = null;
    }
  }, duration);

  function clear() {
    window.clearTimeout(timeoutId);
    backgroundLayer.innerHTML = "";
  }

  clearCurrentAnimation = clear;
}

function playPopperAnimation() {
  resetBackgroundLayer();

  const duration = 1200;
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2 + 40;
  const particleCount = 26;

  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";

    const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.3;
    const distance = 80 + Math.random() * 80;
    const size = 7 + Math.random() * 7;
    const hue = 280 + Math.random() * 80;
    const saturation = 75 + Math.random() * 20;

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${centerX}px`;
    particle.style.top = `${centerY}px`;
    particle.style.background = `radial-gradient(circle at 30% 30%, #fff, hsl(${hue}, ${saturation}%, 60%))`;
    particle.style.transformOrigin = "center";
    particle.style.boxShadow = "0 0 16px rgba(255, 255, 255, 0.7)";

    const translateX = Math.cos(angle) * distance;
    const translateY = Math.sin(angle) * distance;
    const rotation = (Math.random() - 0.5) * 360;

    particle.style.animation = `popperBurst ${0.9 + Math.random() * 0.25}s cubic-bezier(0.15, 0.82, 0.21, 1) forwards`;
    particle.style.setProperty("--tx", `${translateX}px`);
    particle.style.setProperty("--ty", `${translateY}px`);
    particle.style.setProperty("--rot", `${rotation}deg`);

    particle.style.transform = `translate(-50%, -50%) translate(${translateX}px, ${translateY}px) rotate(${rotation}deg)`;

    backgroundLayer.appendChild(particle);
  }

  const timeoutId = window.setTimeout(() => {
    backgroundLayer.innerHTML = "";
    if (clearCurrentAnimation === clear) {
      clearCurrentAnimation = null;
    }
  }, duration);

  function clear() {
    window.clearTimeout(timeoutId);
    backgroundLayer.innerHTML = "";
  }

  clearCurrentAnimation = clear;
}

function playGlowBurstAnimation() {
  resetBackgroundLayer();

  const duration = 1400;
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2 + 10;

  const glow = document.createElement("div");
  glow.className = "glow-circle";

  const size = Math.max(window.innerWidth, window.innerHeight) * 0.9;

  glow.style.width = `${size}px`;
  glow.style.height = `${size}px`;
  glow.style.left = `${centerX}px`;
  glow.style.top = `${centerY}px`;
  glow.style.background = "radial-gradient(circle, rgba(244, 244, 245, 0.9), rgba(56, 189, 248, 0.8), rgba(76, 106, 255, 0.0))";
  glow.style.mixBlendMode = "screen";
  glow.style.transform = "translate(-50%, -50%) scale(0.1)";
  glow.style.animation = "glowPulse 1.2s ease-out forwards";

  backgroundLayer.appendChild(glow);

  const timeoutId = window.setTimeout(() => {
    backgroundLayer.innerHTML = "";
    if (clearCurrentAnimation === clear) {
      clearCurrentAnimation = null;
    }
  }, duration);

  function clear() {
    window.clearTimeout(timeoutId);
    backgroundLayer.innerHTML = "";
  }

  clearCurrentAnimation = clear;
}

function playRandomAnimation() {
  const animations = [playConfettiAnimation, playPopperAnimation, playGlowBurstAnimation];
  const index = Math.floor(Math.random() * animations.length);
  animations[index]();
}

greetButton.addEventListener("click", () => {
  setGreeting();
  playRandomAnimation();
});

nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    greetButton.click();
  }
});

