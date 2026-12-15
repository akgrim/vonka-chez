/* ==========================================================================
   VONKA CHEZ — DEEP SPACE SHIMMERING WHITE / BLUE / MAGENTA SPARKLES
   Crisp 1px–2px twinkling pixel-glitter stars for both the deep-space
   backdrop and the opening Vonka logo sparkle splash screen.
   ========================================================================== */

const SPACE_PALETTE = [
  { r: 245, g: 247, b: 255 }, // Shimmering White Starlight
  { r: 92, g: 156, b: 255 },  // Electric Cobalt Blue
  { r: 236, g: 96, b: 204 },  // Vibrant Magenta Glitter
];

function drawSparkle(ctx, x, y, size, tone, alpha, crossStrength) {
  if (alpha <= 0.02) return;
  ctx.fillStyle = `rgba(${tone.r}, ${tone.g}, ${tone.b}, ${alpha.toFixed(3)})`;
  ctx.fillRect(x, y, size, size);

  if (crossStrength > 0) {
    const wing = alpha * crossStrength;
    ctx.fillStyle = `rgba(${tone.r}, ${tone.g}, ${tone.b}, ${wing.toFixed(3)})`;
    ctx.fillRect(x - 1, y, 1, size);
    ctx.fillRect(x + size, y, 1, size);
    ctx.fillRect(x, y - 1, size, 1);
    ctx.fillRect(x, y + size, size, 1);

    if (crossStrength > 0.36 && size >= 2) {
      const tip = alpha * crossStrength * 0.45;
      ctx.fillStyle = `rgba(248, 250, 255, ${tip.toFixed(3)})`;
      ctx.fillRect(x - 2, y, 1, 1);
      ctx.fillRect(x + size + 1, y + size - 1, 1, 1);
      ctx.fillRect(x, y - 2, 1, 1);
      ctx.fillRect(x + size - 1, y + size + 1, 1, 1);
    }
  }
}

export function createPixelSparkleField(canvas, options = {}) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { destroy() {} };

  const reducedMotion = Boolean(options.reducedMotion);
  const densityDivisor = options.dense ? 7200 : 18500;
  const maxStars = options.dense ? 150 : 78;
  const minStars = options.dense ? 64 : 36;
  const withTrail = Boolean(options.trail);

  let width = 0;
  let height = 0;
  let raf = 0;
  const stars = [];
  const trail = [];

  function seed() {
    stars.length = 0;
    const count = Math.max(minStars, Math.min(maxStars, Math.floor((width * height) / densityDivisor)));
    for (let i = 0; i < count; i++) {
      const pick = Math.random();
      const tone = pick < 0.42 ? SPACE_PALETTE[0] : pick < 0.72 ? SPACE_PALETTE[1] : SPACE_PALETTE[2];
      stars.push({
        x: Math.floor(Math.random() * width),
        y: Math.floor(Math.random() * height),
        size: Math.random() > 0.74 ? 2 : 1,
        phase: Math.random() * Math.PI * 2,
        speed: 1.1 + Math.random() * 2.4,
        baseAlpha: 0.22 + Math.random() * 0.68,
        tone,
      });
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    seed();
  }

  let lastMove = 0;
  function onPointerMove(e) {
    if (!withTrail || reducedMotion) return;
    const now = performance.now();
    if (now - lastMove < 42) return;
    lastMove = now;
    if (trail.length > 26) trail.shift();
    const tone = SPACE_PALETTE[Math.floor(Math.random() * SPACE_PALETTE.length)];
    trail.push({
      x: Math.floor(e.clientX + (Math.random() - 0.5) * 26),
      y: Math.floor(e.clientY + (Math.random() - 0.5) * 26),
      size: Math.random() > 0.65 ? 2 : 1,
      life: 1.0,
      decay: 0.025 + Math.random() * 0.018,
      tone,
    });
  }

  function render(ts) {
    ctx.clearRect(0, 0, width, height);
    const t = ts * 0.001;

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const wave = reducedMotion ? 0.7 : 0.5 + 0.5 * Math.sin(t * s.speed + s.phase);
      const twinkle = Math.pow(wave, 2.8);
      const alpha = s.baseAlpha * (0.14 + 0.86 * twinkle);
      const cross = twinkle > 0.78 ? (twinkle - 0.78) * 2.1 : 0;
      drawSparkle(ctx, s.x, s.y, s.size, s.tone, alpha, cross);
    }

    if (withTrail && !reducedMotion) {
      for (let i = trail.length - 1; i >= 0; i--) {
        const m = trail[i];
        m.life -= m.decay;
        if (m.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        drawSparkle(ctx, m.x, m.y, m.size, m.tone, m.life * 0.72, m.life > 0.7 ? 0.35 : 0);
      }
    }

    if (!reducedMotion) {
      raf = requestAnimationFrame(render);
    }
  }

  resize();
  window.addEventListener("resize", resize);
  if (withTrail) window.addEventListener("pointermove", onPointerMove, { passive: true });

  if (reducedMotion) {
    render(0);
  } else {
    raf = requestAnimationFrame(render);
  }

  return {
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      if (withTrail) window.removeEventListener("pointermove", onPointerMove);
    },
  };
}
