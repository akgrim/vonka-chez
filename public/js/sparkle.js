/* ==========================================================================
   VONKA CHEZ — MINIMAL MAGENTA & BLUE PIXEL-SPARKLE LAYER
   Ultra-tiny 1px–2px crisp pixel glints across pitch-black obsidian glass.
   Strictly restrained chroma footprint (< 1% screen area) for gallery luxury.
   ========================================================================== */

export function createPixelSparkleField(canvas, options = {}) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { setReducedMotion() {}, destroy() {} };

  let reducedMotion = Boolean(options.reducedMotion);
  let width = 0;
  let height = 0;
  let raf = 0;

  const ambient = [];
  const trail = [];

  const PALETTE = [
    { r: 220, g: 107, b: 194 }, // OKLCH-balanced Magenta
    { r: 102, g: 151, b: 255 }, // OKLCH-balanced Cobalt Blue
    { r: 236, g: 238, b: 247 }, // Specular Pearl Micro-Core
  ];

  function seedAmbient() {
    ambient.length = 0;
    const count = Math.max(28, Math.min(56, Math.floor((width * height) / 28000)));
    for (let i = 0; i < count; i++) {
      const pick = Math.random();
      const tone = pick < 0.44 ? PALETTE[0] : pick < 0.88 ? PALETTE[1] : PALETTE[2];
      ambient.push({
        x: Math.floor(Math.random() * width),
        y: Math.floor(Math.random() * height),
        size: Math.random() > 0.72 ? 2 : 1,
        phase: Math.random() * Math.PI * 2,
        speed: 0.7 + Math.random() * 1.4,
        baseAlpha: 0.14 + Math.random() * 0.44,
        tone,
      });
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    seedAmbient();
  }

  let lastTrailTs = 0;
  function onPointerMove(e) {
    if (reducedMotion) return;
    const now = performance.now();
    if (now - lastTrailTs < 48) return;
    lastTrailTs = now;

    if (trail.length > 26) trail.shift();
    const tone = Math.random() > 0.5 ? PALETTE[0] : PALETTE[1];
    trail.push({
      x: Math.floor(e.clientX + (Math.random() - 0.5) * 28),
      y: Math.floor(e.clientY + (Math.random() - 0.5) * 28),
      size: Math.random() > 0.65 ? 2 : 1,
      life: 1.0,
      decay: 0.022 + Math.random() * 0.018,
      tone,
    });
  }

  function drawPixel(x, y, size, tone, alpha, withCross) {
    if (alpha <= 0.02) return;
    ctx.fillStyle = `rgba(${tone.r}, ${tone.g}, ${tone.b}, ${alpha.toFixed(3)})`;
    ctx.fillRect(x, y, size, size);

    // Whisper-subtle 1px diamond sparkle cross only at peak twinkle
    if (withCross && alpha > 0.46) {
      const wing = alpha * 0.32;
      ctx.fillStyle = `rgba(${tone.r}, ${tone.g}, ${tone.b}, ${wing.toFixed(3)})`;
      ctx.fillRect(x - 1, y, 1, size);
      ctx.fillRect(x + size, y, 1, size);
      ctx.fillRect(x, y - 1, size, 1);
      ctx.fillRect(x, y + size, size, 1);
    }
  }

  function render(ts) {
    ctx.clearRect(0, 0, width, height);
    const t = ts * 0.001;

    for (let i = 0; i < ambient.length; i++) {
      const p = ambient[i];
      const wave = reducedMotion ? 0.62 : 0.5 + 0.5 * Math.sin(t * p.speed + p.phase);
      const twinkle = Math.pow(wave, 3.2);
      const alpha = p.baseAlpha * (0.18 + 0.82 * twinkle);
      drawPixel(p.x, p.y, p.size, p.tone, alpha, p.size === 2 && twinkle > 0.85);
    }

    if (!reducedMotion) {
      for (let i = trail.length - 1; i >= 0; i--) {
        const m = trail[i];
        m.life -= m.decay;
        if (m.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        drawPixel(m.x, m.y, m.size, m.tone, m.life * 0.56, m.life > 0.8);
      }
    }

    if (!reducedMotion) {
      raf = requestAnimationFrame(render);
    }
  }

  function start() {
    cancelAnimationFrame(raf);
    if (reducedMotion) {
      render(0);
    } else {
      raf = requestAnimationFrame(render);
    }
  }

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  start();

  return {
    setReducedMotion(flag) {
      reducedMotion = Boolean(flag);
      start();
    },
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    },
  };
}
