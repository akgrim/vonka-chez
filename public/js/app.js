/* ==========================================================================
   VONKA CHEZ — SPLASH SCREEN, 3D PIGMENT PREVIEW & SCROLLYTELLING ENGINE
   ========================================================================== */

import { createPigmentPreview, SHOP_PIGMENTS } from "./resin3d.js";
import { createPixelSparkleField } from "./sparkle.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const params = new URLSearchParams(window.location.search);

// ==========================================================================
// 1. SPARKLE-GLITTER SPLASH SCREEN WITH VONKA LOGO
// ==========================================================================
const splashEl = document.getElementById("splash");
const splashCanvas = document.getElementById("splash-sparkle-canvas");
const bgSparkleCanvas = document.getElementById("sparkle-canvas");

let splashSparkles = null;
if (splashCanvas && splashEl && !reducedMotion && params.get("nosplash") !== "1") {
  splashSparkles = createPixelSparkleField(splashCanvas, {
    dense: true,
    trail: false,
    reducedMotion: false,
  });

  let dismissed = false;
  const dismissSplash = () => {
    if (dismissed) return;
    dismissed = true;
    splashEl.classList.add("is-hidden");
    document.body.classList.remove("splash-active");
    window.setTimeout(() => {
      splashSparkles?.destroy();
      splashEl.remove();
    }, 720);
  };

  window.setTimeout(dismissSplash, 1650);
  splashEl.addEventListener("click", dismissSplash);
  window.addEventListener("keydown", dismissSplash, { once: true });
} else if (splashEl) {
  document.body.classList.remove("splash-active");
  splashEl.remove();
}

// Deep-Space White / Blue / Magenta Sparkle Field
if (bgSparkleCanvas) {
  createPixelSparkleField(bgSparkleCanvas, {
    dense: false,
    trail: true,
    reducedMotion,
  });
}

// ==========================================================================
// 2. 3D MAGIC PIGMENTS PREVIEW (±45° CLAMP, NO RIPPLE, PIGMENT AMOUNT SLIDER)
// ==========================================================================
const resinCanvas = document.getElementById("resin-webgl");
const activeNameEl = document.getElementById("active-pigment-name");
const amountSlider = document.getElementById("pigment-amount");
const amountLabel = document.getElementById("pigment-amount-label");

const initialPigment = SHOP_PIGMENTS[params.get("pigment")] ? params.get("pigment") : "galactic";
const initialAmount = Math.max(15, Math.min(100, Number(params.get("amount")) || 78));

if (amountSlider) amountSlider.value = String(initialAmount);
if (amountLabel) amountLabel.textContent = `${initialAmount}%`;

const preview = resinCanvas
  ? createPigmentPreview(resinCanvas, {
      initialPreset: initialPigment,
      initialAmount: initialAmount / 100,
      reducedMotion,
    })
  : null;

function setPigment(key) {
  const item = SHOP_PIGMENTS[key];
  if (!item) return;
  preview?.setPreset(key);
  if (activeNameEl) activeNameEl.textContent = item.name;
  document.querySelectorAll(".pigment-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.pigment === key));
  });
}

setPigment(initialPigment);

document.querySelectorAll(".pigment-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    setPigment(btn.dataset.pigment);
  });
});

amountSlider?.addEventListener("input", () => {
  const val = Number(amountSlider.value);
  if (amountLabel) amountLabel.textContent = `${val}%`;
  preview?.setAmount(val / 100);
});

// ==========================================================================
// 3. PROGRESSIVE SCROLLYTELLING REVEALS
// ==========================================================================
const storyBeats = document.querySelectorAll(".story-reveal");

if ("IntersectionObserver" in window && !reducedMotion && !window.location.hash) {
  const vh = window.innerHeight || 900;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("is-pending");
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  storyBeats.forEach((beat) => {
    const r = beat.getBoundingClientRect();
    if (r.top > vh + 40) {
      beat.classList.add("is-pending");
      io.observe(beat);
    } else {
      beat.classList.add("is-visible");
    }
  });
} else {
  storyBeats.forEach((beat) => beat.classList.add("is-visible"));
}

const yearEl = document.getElementById("year-now");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
