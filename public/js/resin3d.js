/* ==========================================================================
   VONKA CHEZ — 3D POUR-RESIN WEBGL ENGINE & PROCEDURAL RESIN PLATES
   Zero-dependency WebGL ray-marched sculpted epoxy resin monolith with
   refractive clear-coat, domain-warped pour marbling, micro-glitter crystals,
   rubber-band 3D drag physics, and graceful 2D fallback.
   ========================================================================== */

export const PIGMENT_PRESETS = {
  aurora: {
    id: "aurora",
    label: "Obsidian Aurora",
    code: "MP-01",
    primary: [0.24, 0.48, 0.96],    // Cobalt Aurora
    secondary: [0.84, 0.34, 0.74],  // Magenta Mica
    accent: [0.58, 0.78, 1.0],      // Pearl-Blue Lacing
    swirl: 1.0,
  },
  geode: {
    id: "geode",
    label: "Midnight Geode",
    code: "MP-02",
    primary: [0.80, 0.30, 0.70],    // Velvet Magenta
    secondary: [0.34, 0.42, 0.92],  // Deep Indigo
    accent: [0.94, 0.68, 0.88],     // Quartz Edge
    swirl: 1.35,
  },
  abyss: {
    id: "abyss",
    label: "Cobalt Lacing",
    code: "MP-03",
    primary: [0.20, 0.56, 0.98],    // Oceanic Cobalt
    secondary: [0.48, 0.30, 0.82],  // Abyss Violet
    accent: [0.84, 0.90, 1.0],      // Wave Foam Lacing
    swirl: 0.85,
  },
  alchemy: {
    id: "alchemy",
    label: "Transmutation",
    code: "MP-04",
    primary: [0.64, 0.28, 0.88],    // Ultraviolet Orchid
    secondary: [0.26, 0.62, 0.96],  // Electric Cerulean
    accent: [0.96, 0.48, 0.84],     // Prism Magenta
    swirl: 1.18,
  },
};

const VERTEX_SHADER = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

varying vec2 vUv;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uRot;
uniform vec2 uPointer;
uniform float uRipple;
uniform vec2 uRipplePos;
uniform vec3 uColA;
uniform vec3 uColB;
uniform vec3 uColC;
uniform float uSwirl;

mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.52;
  mat2 m = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += amp * noise(p);
    p = m * p * 2.04 + vec2(1.7, 3.1);
    amp *= 0.5;
  }
  return v;
}

// 3D Rounded Sculpted Resin Slab SDF with subtle cured meniscus doming
float sdResinMonolith(vec3 p) {
  // Subtle organic pour-resin dome & sculpted edge undulation
  float dome = 0.032 * cos(p.x * 2.2) * cos(p.y * 1.9);
  float rippleDist = length(p.xy - uRipplePos * 1.15);
  float rippleWave = sin(rippleDist * 14.0 - uTime * 6.0) * exp(-rippleDist * 3.0) * uRipple * 0.018;
  vec3 q = p;
  q.z -= dome + rippleWave;

  // Sleek gallery monolith proportions (portrait beveled obsidian slab)
  vec3 b = vec3(0.60, 0.72, 0.145);
  float r = 0.095;
  vec3 d = abs(q) - b;
  return length(max(d, 0.0)) + min(max(d.x, max(d.y, d.z)), 0.0) - r;
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.0022, -0.0022);
  return normalize(
    e.xyy * sdResinMonolith(p + e.xyy) +
    e.yyx * sdResinMonolith(p + e.yyx) +
    e.yxy * sdResinMonolith(p + e.yxy) +
    e.xxx * sdResinMonolith(p + e.xxx)
  );
}

// Multi-strata domain-warped pour resin pigments + suspended micro-glitter
vec3 sampleResinInterior(vec2 uv, vec3 viewDir, vec3 lightDir, float depthLayer) {
  float t = uTime * 0.09 * uSwirl;
  vec2 p = uv * (1.75 + depthLayer * 0.35);

  // Domain warping for authentic liquid epoxy pour ribbons
  vec2 q = vec2(
    fbm(p + vec2(0.0, t * 0.6)),
    fbm(p + vec2(5.2, -t * 0.45))
  );
  vec2 r = vec2(
    fbm(p + 2.6 * q * uSwirl + vec2(1.7, 9.2) + t * 0.25),
    fbm(p + 2.4 * q * uSwirl + vec2(8.3, 2.8) - t * 0.22)
  );
  float flow = fbm(p + 2.2 * r);

  // Delicate resin lacing filaments (bright thin ridges where pigments separate)
  float lace = smoothstep(0.60, 0.74, abs(sin((flow * 6.2 + q.x * 2.4) * 3.14159)));
  lace *= smoothstep(0.32, 0.78, r.y);

  // Pitch-black obsidian resin body with deep translucent pigment currents
  vec3 obsidian = vec3(0.024, 0.025, 0.040);
  float veinA = smoothstep(0.28, 0.76, flow) * smoothstep(0.22, 0.85, q.x);
  float veinB = smoothstep(0.36, 0.82, r.x) * (1.0 - veinA * 0.45);

  vec3 col = obsidian;
  col = mix(col, uColA * 0.56, veinA * 0.68);
  col = mix(col, uColB * 0.52, veinB * 0.62);
  col += uColC * lace * (0.20 + 0.14 * depthLayer);

  // Suspended microscopic pixel-glitter flecks (magenta & cobalt micro-crystals)
  vec2 cellUv = uv * (68.0 + depthLayer * 26.0);
  vec2 cid = floor(cellUv);
  vec2 cf = fract(cellUv) - 0.5;
  float h = hash21(cid + depthLayer * 19.3);
  if (h > 0.942) {
    float sparkDist = max(abs(cf.x), abs(cf.y)); // Crisp tiny square pixel fleck
    float mask = 1.0 - smoothstep(0.16, 0.34, sparkDist);
    float glintAngle = sin(uTime * (1.6 + fract(h * 31.7) * 2.2) + h * 40.0 + dot(viewDir.xy, vec2(12.0, 9.0)));
    float glint = smoothstep(0.55, 0.99, glintAngle);
    vec3 sparkCol = (fract(h * 17.3) > 0.48) ? vec3(0.95, 0.46, 0.84) : vec3(0.42, 0.68, 1.0);
    col += sparkCol * mask * glint * 1.15;
  }

  return col;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);

  // Pitch-black gallery ambient backdrop with whisper-soft chromatic halo
  float bgRad = length(uv);
  vec3 bg = vec3(0.032, 0.033, 0.050);
  bg += uColA * 0.065 * exp(-bgRad * 2.4);
  bg += uColB * 0.055 * exp(-length(uv - vec2(-0.32, 0.24)) * 2.8);

  // Camera setup (framed slightly above bottom pigment HUD so all 4 3D beveled corners breathe)
  vec3 ro = vec3(0.0, -0.10, 3.55);
  vec3 rd = normalize(vec3(uv, -1.72));

  // Rotate space inversely so monolith orbits cleanly in 3D
  mat2 rx = rot2(uRot.x);
  mat2 ry = rot2(uRot.y);

  vec3 rRo = ro;
  vec3 rRd = rd;
  rRo.yz = rx * rRo.yz;
  rRd.yz = rx * rRd.yz;
  rRo.xz = ry * rRo.xz;
  rRd.xz = ry * rRd.xz;

  // Ray march the 3D resin monolith
  float t = 0.0;
  float d = 0.0;
  bool hit = false;
  for (int i = 0; i < 64; i++) {
    vec3 p = rRo + rRd * t;
    d = sdResinMonolith(p);
    if (d < 0.0014) {
      hit = true;
      break;
    }
    if (t > 6.5) break;
    t += d * 0.92;
  }

  vec3 col = bg;

  if (hit) {
    vec3 p = rRo + rRd * t;
    vec3 n = calcNormal(p);
    vec3 v = -rRd;

    // Key & rim gallery lights subtly follow pointer
    vec3 keyLight = normalize(vec3(0.65 + uPointer.x * 0.75, 0.85 + uPointer.y * 0.55, 1.25));
    vec3 rimLight = normalize(vec3(-0.9, -0.5, 0.6));

    // Refracted parallax sampling across 3 internal epoxy resin layers
    vec3 refr = refract(rRd, n, 1.0 / 1.48);
    vec2 uvLayer0 = p.xy + refr.xy * 0.04;
    vec2 uvLayer1 = p.xy + refr.xy * 0.13;
    vec2 uvLayer2 = p.xy + refr.xy * 0.24;

    vec3 resin0 = sampleResinInterior(uvLayer0, v, keyLight, 0.0);
    vec3 resin1 = sampleResinInterior(uvLayer1, v, keyLight, 1.0);
    vec3 resin2 = sampleResinInterior(uvLayer2, v, keyLight, 2.0);

    vec3 interior = resin0 * 0.52 + resin1 * 0.34 + resin2 * 0.24;

    // Beveled crystal-clear resin edge glow (internal total reflection feel)
    float edgeMask = 1.0 - abs(n.z);
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 4.0);

    // Glossy clear-coat studio softbox specular reflection
    vec3 hKey = normalize(keyLight + v);
    float specSharp = pow(max(dot(n, hKey), 0.0), 110.0);
    float specBroad = pow(max(dot(n, hKey), 0.0), 22.0);

    // Gallery softbox reflection strip across curved cured meniscus
    vec3 refl = reflect(-v, n);
    float studioStrip = smoothstep(0.45, 0.92, refl.y) * smoothstep(0.25, 0.88, 1.0 - abs(refl.x - 0.18));

    // Subtle rim light tinted cobalt/magenta along beveled glass edges
    float rimSpec = pow(max(dot(n, normalize(rimLight + v)), 0.0), 18.0);
    vec3 rimTint = mix(uColA, uColB, smoothstep(-0.6, 0.6, p.y));

    col = interior;
    col += rimTint * (fresnel * 0.58 + edgeMask * 0.16);
    col += rimTint * rimSpec * 0.28;
    col += vec3(0.92, 0.94, 1.0) * (specSharp * 0.95 + specBroad * 0.16 + studioStrip * 0.12);

    // Soft internal depth vignette near slab boundary
    float edgeDark = smoothstep(0.95, 0.25, length(p.xy * vec2(0.95, 0.82)));
    col = mix(col * 0.78, col, 0.35 + 0.65 * edgeDark);
  } else {
    // Subtle dark contact aura around the floating monolith
    float aura = exp(-max(d, 0.0) * 6.5);
    col += mix(uColA, uColB, vUv.x) * aura * 0.12;
  }

  // Gentle filmic tone-curve & zero-halation obsidian floor
  col = col / (col + vec3(0.85));
  col = pow(max(col, 0.0), vec3(0.92));

  gl_FragColor = vec4(col, 1.0);
}
`;

export function createResinMonolith(canvas, options = {}) {
  const gl = canvas.getContext("webgl", {
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });

  const state = {
    preset: PIGMENT_PRESETS[options.initialPreset || "aurora"],
    curA: [...PIGMENT_PRESETS[options.initialPreset || "aurora"].primary],
    curB: [...PIGMENT_PRESETS[options.initialPreset || "aurora"].secondary],
    curC: [...PIGMENT_PRESETS[options.initialPreset || "aurora"].accent],
    curSwirl: PIGMENT_PRESETS[options.initialPreset || "aurora"].swirl,
    rotX: 0.12,
    rotY: -0.22,
    targetRotX: 0.12,
    targetRotY: -0.22,
    pointerX: 0,
    pointerY: 0,
    ripple: 0,
    rippleX: 0,
    rippleY: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    reducedMotion: Boolean(options.reducedMotion),
    time: 0,
    raf: 0,
    isFallback: false,
  };

  function setPreset(presetKey) {
    const next = PIGMENT_PRESETS[presetKey];
    if (!next) return;
    state.preset = next;
    state.ripple = Math.max(state.ripple, 0.75);
    state.rippleX = 0;
    state.rippleY = 0;
  }

  function setReducedMotion(flag) {
    state.reducedMotion = Boolean(flag);
  }

  // Interactive 3D Pointer & Rubber-Band Drag Controls
  function bindControls() {
    const parent = canvas.parentElement || canvas;

    parent.addEventListener("pointerdown", (e) => {
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      const rect = canvas.getBoundingClientRect();
      state.rippleX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      state.rippleY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      state.ripple = 1.0;
    });

    window.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        if (nx >= -1.4 && nx <= 1.4 && ny >= -1.4 && ny <= 1.4) {
          state.pointerX = Math.max(-1, Math.min(1, nx));
          state.pointerY = Math.max(-1, Math.min(1, ny));
        }
      }

      if (!state.dragging) return;
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;

      // Rubber-band damped resistance beyond ±0.72 rad
      const resistY = Math.abs(state.targetRotY) > 0.72 ? 0.32 : 1.0;
      const resistX = Math.abs(state.targetRotX) > 0.58 ? 0.32 : 1.0;
      state.targetRotY += dx * 0.0068 * resistY;
      state.targetRotX += dy * 0.0058 * resistX;
    });

    const endDrag = () => {
      if (!state.dragging) return;
      state.dragging = false;
      // Spring snap-back inside ergonomic gallery viewing bounds
      state.targetRotY = Math.max(-0.68, Math.min(0.68, state.targetRotY));
      state.targetRotX = Math.max(-0.52, Math.min(0.52, state.targetRotX));
    };

    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
  }

  bindControls();

  // Graceful 2D Canvas Pour-Resin Fallback if WebGL unavailable
  if (!gl) {
    state.isFallback = true;
    const ctx = canvas.getContext("2d");
    const drawFallback = () => {
      if (!ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      renderResinPlate(canvas, {
        seed: 7,
        primary: state.preset.primary,
        secondary: state.preset.secondary,
        accent: state.preset.accent,
        variant: "aurora",
      });
    };
    drawFallback();
    window.addEventListener("resize", drawFallback);
    return {
      setPreset(k) {
        setPreset(k);
        drawFallback();
      },
      setReducedMotion,
      isWebGL: false,
    };
  }

  // Compile Shaders
  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error("Resin shader compile error:", gl.getShaderInfoLog(shader));
      return null;
    }
    return shader;
  }

  const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vs || !fs) {
    return { setPreset, setReducedMotion, isWebGL: false };
  }

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("Resin shader link error:", gl.getProgramInfoLog(program));
    return { setPreset, setReducedMotion, isWebGL: false };
  }

  gl.useProgram(program);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );

  const aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const loc = {
    res: gl.getUniformLocation(program, "uRes"),
    time: gl.getUniformLocation(program, "uTime"),
    rot: gl.getUniformLocation(program, "uRot"),
    pointer: gl.getUniformLocation(program, "uPointer"),
    ripple: gl.getUniformLocation(program, "uRipple"),
    ripplePos: gl.getUniformLocation(program, "uRipplePos"),
    colA: gl.getUniformLocation(program, "uColA"),
    colB: gl.getUniformLocation(program, "uColB"),
    colC: gl.getUniformLocation(program, "uColC"),
    swirl: gl.getUniformLocation(program, "uSwirl"),
  };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  let lastTs = performance.now();

  function tick(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    resize();

    if (!state.reducedMotion) {
      state.time += dt;
    }

    // Smooth pigment cross-melt (interruptible lerp)
    const lerpRate = Math.min(1, dt * 4.5);
    for (let i = 0; i < 3; i++) {
      state.curA[i] += (state.preset.primary[i] - state.curA[i]) * lerpRate;
      state.curB[i] += (state.preset.secondary[i] - state.curB[i]) * lerpRate;
      state.curC[i] += (state.preset.accent[i] - state.curC[i]) * lerpRate;
    }
    state.curSwirl += (state.preset.swirl - state.curSwirl) * lerpRate;

    // Idle sculptural breathing + pointer hover tilt
    const idleY = state.reducedMotion ? -0.18 : Math.sin(state.time * 0.42) * 0.20;
    const idleX = state.reducedMotion ? 0.10 : Math.cos(state.time * 0.34) * 0.08 + 0.10;
    const desiredY = state.dragging ? state.targetRotY : state.targetRotY * 0.35 + idleY + state.pointerX * 0.20;
    const desiredX = state.dragging ? state.targetRotX : state.targetRotX * 0.35 + idleX - state.pointerY * 0.15;

    const spring = Math.min(1, dt * (state.dragging ? 12.0 : 5.2));
    state.rotY += (desiredY - state.rotY) * spring;
    state.rotX += (desiredX - state.rotX) * spring;

    if (!state.dragging) {
      state.targetRotY *= Math.pow(0.2, dt);
      state.targetRotX *= Math.pow(0.2, dt);
    }

    state.ripple *= Math.pow(0.08, dt);

    gl.uniform2f(loc.res, canvas.width, canvas.height);
    gl.uniform1f(loc.time, state.time);
    gl.uniform2f(loc.rot, state.rotX, state.rotY);
    gl.uniform2f(loc.pointer, state.pointerX, state.pointerY);
    gl.uniform1f(loc.ripple, state.ripple);
    gl.uniform2f(loc.ripplePos, state.rippleX, state.rippleY);
    gl.uniform3fv(loc.colA, state.curA);
    gl.uniform3fv(loc.colB, state.curB);
    gl.uniform3fv(loc.colC, state.curC);
    gl.uniform1f(loc.swirl, state.curSwirl);

    gl.drawArrays(gl.TRIANGLES, 0, 6);
    state.raf = requestAnimationFrame(tick);
  }

  resize();
  state.raf = requestAnimationFrame(tick);

  return {
    setPreset,
    setReducedMotion,
    isWebGL: true,
    destroy() {
      cancelAnimationFrame(state.raf);
    },
  };
}

/* ==========================================================================
   PROCEDURAL POUR-RESIN EXHIBITION PLATES (Zero External Image Failures, Zero CLS)
   Renders glossy layered resin veins, geode rings, lacing cells, & micro-glitter.
   ========================================================================== */
export function renderResinPlate(canvas, config) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = 640;
  const h = 512;
  canvas.width = w;
  canvas.height = h;

  const seed = config.seed || 1;
  const rand = (n) => {
    const x = Math.sin(seed * 91.7 + n * 127.1) * 43758.5453;
    return x - Math.floor(x);
  };

  const toRgb = (arr, alpha = 1) =>
    `rgba(${Math.round(arr[0] * 255)}, ${Math.round(arr[1] * 255)}, ${Math.round(arr[2] * 255)}, ${alpha})`;

  // 1. Pitch-black obsidian poured base
  const baseGrad = ctx.createLinearGradient(0, 0, w, h);
  baseGrad.addColorStop(0, "#08080e");
  baseGrad.addColorStop(0.55, "#0d0d17");
  baseGrad.addColorStop(1, "#07070c");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. Deep translucent resin pigment clouds
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < 6; i++) {
    const cx = w * (0.15 + rand(i * 3 + 1) * 0.72);
    const cy = h * (0.14 + rand(i * 3 + 2) * 0.72);
    const rad = w * (0.28 + rand(i * 3 + 3) * 0.34);
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    const col = i % 2 === 0 ? config.primary : config.secondary;
    g.addColorStop(0, toRgb(col, 0.34));
    g.addColorStop(0.52, toRgb(col, 0.11));
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.restore();

  // 3. Layered fluid pour ribbons / geode contours / ocean lacing
  ctx.save();
  const ribbons = config.variant === "geode" ? 28 : 22;
  for (let i = 0; i < ribbons; i++) {
    const t = i / ribbons;
    ctx.beginPath();
    if (config.variant === "geode") {
      const cx = w * (0.48 + (rand(9) - 0.5) * 0.18);
      const cy = h * (0.52 + (rand(11) - 0.5) * 0.18);
      const rx = 38 + t * w * 0.44;
      const ry = 28 + t * h * 0.42;
      for (let a = 0; a <= 72; a++) {
        const ang = (a / 72) * Math.PI * 2;
        const wob =
          1 +
          Math.sin(ang * 3 + seed + t * 5) * 0.08 +
          Math.cos(ang * 5 - t * 4) * 0.045;
        const px = cx + Math.cos(ang) * rx * wob;
        const py = cy + Math.sin(ang) * ry * wob;
        if (a === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    } else {
      const baseY = h * (-0.08 + t * 1.18);
      const amp = 26 + rand(i + 20) * 44;
      const freq = 0.0055 + rand(i + 40) * 0.0055;
      const phase = seed * 1.9 + i * 0.52;
      for (let x = -16; x <= w + 16; x += 14) {
        const y =
          baseY +
          Math.sin(x * freq + phase) * amp +
          Math.cos(x * freq * 1.9 - phase * 0.7) * (amp * 0.42);
        if (x === -16) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    }

    const col =
      i % 5 === 0
        ? config.accent
        : i % 2 === 0
        ? config.primary
        : config.secondary;
    ctx.strokeStyle = toRgb(col, i % 5 === 0 ? 0.34 : 0.22);
    ctx.lineWidth = i % 5 === 0 ? 1.5 : 3.4 + rand(i + 70) * 8.5;
    ctx.stroke();
  }
  ctx.restore();

  // 4. Tiny sparse magenta & blue pixel-sparkle glitter suspended in clear-coat
  for (let i = 0; i < 68; i++) {
    const px = Math.floor(rand(i * 5 + 100) * w);
    const py = Math.floor(rand(i * 5 + 101) * h);
    const size = rand(i * 5 + 102) > 0.72 ? 2 : 1;
    const isMag = rand(i * 5 + 103) > 0.48;
    const alpha = 0.32 + rand(i * 5 + 104) * 0.62;
    ctx.fillStyle = isMag
      ? `rgba(220, 107, 194, ${alpha})`
      : `rgba(102, 151, 255, ${alpha})`;
    ctx.fillRect(px, py, size, size);
  }

  // 5. Glossy epoxy glass topcoat specular sweep
  const sheen = ctx.createLinearGradient(0, 0, w * 0.85, h * 0.75);
  sheen.addColorStop(0, "rgba(240, 244, 255, 0.11)");
  sheen.addColorStop(0.24, "rgba(240, 244, 255, 0.025)");
  sheen.addColorStop(0.45, "rgba(0, 0, 0, 0)");
  sheen.addColorStop(1, "rgba(102, 151, 255, 0.04)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);
}
