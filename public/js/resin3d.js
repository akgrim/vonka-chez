/* ==========================================================================
   VONKA CHEZ — 3D MAGIC PIGMENTS WEBGL PREVIEW
   Clamped ±45° orbit from center, zero ripple, live pigment amount control,
   vibrant luminous mica swirls, and view-reactive shimmering micro-glitter.
   ========================================================================== */

export const SHOP_PIGMENTS = {
  galactic: {
    id: "galactic",
    name: "Galactic Blue",
    primary: [0.14, 0.50, 1.0],     // Electric Galactic Cobalt
    secondary: [0.95, 0.24, 0.82],  // Cosmic Magenta Shift
    highlight: [0.76, 0.93, 1.0],   // Diamond Starlight Lacing
    swirl: 1.08,
  },
  rosegold: {
    id: "rosegold",
    name: "Rose Gold",
    primary: [0.98, 0.28, 0.66],    // Vivid Rose-Magenta
    secondary: [1.0, 0.72, 0.34],   // Shimmering Warm Gold
    highlight: [1.0, 0.88, 0.94],   // Pearl Rose Flash
    swirl: 1.18,
  },
  ocean: {
    id: "ocean",
    name: "Ocean Boost",
    primary: [0.06, 0.84, 1.0],     // Luminous Aqua Cyan
    secondary: [0.22, 0.36, 1.0],   // Deep Abyss Cobalt
    highlight: [0.88, 0.98, 1.0],   // Foam Lacing White-Blue
    swirl: 0.96,
  },
  teal: {
    id: "teal",
    name: "Golden Teal",
    primary: [0.06, 0.86, 0.72],    // Jewel Emerald Teal
    secondary: [1.0, 0.76, 0.24],   // Liquid Gold Mica
    highlight: [0.86, 1.0, 0.92],   // Bright Prismatic Edge
    swirl: 1.12,
  },
};

const MAX_TILT = Math.PI / 4; // Strict 45 degrees from center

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
uniform float uAmount;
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
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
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
    p = m * p * 2.04 + vec2(1.9, 3.4);
    amp *= 0.5;
  }
  return v;
}

// 3D Rounded Sculpted Resin Specimen (no ripple distortion)
float sdResinSlab(vec3 p) {
  float dome = 0.036 * cos(p.x * 2.1) * cos(p.y * 2.1);
  vec3 q = p;
  q.z -= dome;

  vec3 b = vec3(0.76, 0.64, 0.145);
  float r = 0.105;
  vec3 d = abs(q) - b;
  return length(max(d, 0.0)) + min(max(d.x, max(d.y, d.z)), 0.0) - r;
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.0022, -0.0022);
  return normalize(
    e.xyy * sdResinSlab(p + e.xyy) +
    e.yyx * sdResinSlab(p + e.yyx) +
    e.yxy * sdResinSlab(p + e.yxy) +
    e.xxx * sdResinSlab(p + e.xxx)
  );
}

// Individual faceted glitter crystals that shimmer as viewing/tilt angle shifts
vec3 sampleGlitterLayer(vec2 uv, vec3 viewDir, vec3 lightDir, float scale, float seedOffset, float density) {
  vec2 gUv = uv * scale;
  vec2 id = floor(gUv);
  vec2 f = fract(gUv) - 0.5;

  vec2 rnd = hash22(id + seedOffset);
  float h = rnd.x;

  // Threshold scales cleanly with Pigment Amount slider
  float thresh = mix(0.955, 0.825, density);
  if (h < thresh) return vec3(0.0);

  // Jitter crystal center slightly inside cell so sparkles feel natural, not gridded
  vec2 offset = (rnd - 0.5) * 0.42;
  vec2 d = abs(f - offset);
  float sq = max(d.x, d.y);
  float core = 1.0 - smoothstep(0.11, 0.26, sq);

  // Each crystal gets its own 3D micro-facet normal -> shimmers crisply on tilt
  vec3 facetN = normalize(vec3(
    (rnd.x - 0.5) * 1.6,
    (rnd.y - 0.5) * 1.6,
    1.0
  ));
  vec3 halfV = normalize(viewDir + lightDir);
  float facetFlash = pow(max(dot(facetN, halfV), 0.0), 14.0);
  float twinkle = 0.45 + 0.55 * sin(uTime * (2.6 + rnd.y * 3.8) + h * 62.0 + uRot.y * 11.0 - uRot.x * 9.0);
  float shimmer = (0.35 + 1.55 * facetFlash) * (0.45 + 0.75 * pow(twinkle, 2.0));

  // Crisp shimmering white, blue, magenta, and active pigment metallic flakes
  float pick = fract(h * 37.3);
  vec3 flakeCol =
    (pick < 0.36) ? vec3(0.96, 0.98, 1.0) :
    (pick < 0.62) ? uColA * 1.35 :
    (pick < 0.84) ? uColB * 1.35 :
    uColC * 1.3;

  return flakeCol * core * shimmer;
}

// Vibrant domain-warped pigment pour + silky mica iridescence + multi-depth glitter
vec3 samplePigmentPour(vec2 uv, vec3 viewDir, vec3 lightDir, float depthLayer) {
  float t = uTime * 0.08 * uSwirl;
  vec2 p = uv * (1.82 + depthLayer * 0.34);

  vec2 q = vec2(
    fbm(p + vec2(0.0, t * 0.55)),
    fbm(p + vec2(5.2, -t * 0.40))
  );
  vec2 r = vec2(
    fbm(p + 2.75 * q * uSwirl + vec2(1.7, 9.2) + t * 0.24),
    fbm(p + 2.55 * q * uSwirl + vec2(8.3, 2.8) - t * 0.20)
  );
  float flow = fbm(p + 2.35 * r);

  // Silky pearl-mica sheen that shifts when tilted
  vec2 flowGrad = normalize(vec2(q.x - r.y, r.x - q.y) + 0.001);
  float micaSheen = pow(max(dot(flowGrad, normalize(viewDir.xy + lightDir.xy + 0.01)), 0.0), 3.0);

  // Crisp luminous resin lacing veins
  float lace = smoothstep(0.62, 0.78, abs(sin((flow * 6.4 + q.x * 2.6) * 3.14159)));
  lace *= smoothstep(0.28, 0.76, r.y);

  // Deep space obsidian resin base
  vec3 obsidian = vec3(0.012, 0.013, 0.024);

  // Pigment Amount controls coverage, vibrancy, and mica glow
  float amt = clamp(uAmount, 0.12, 1.0);
  float spreadA = smoothstep(mix(0.56, 0.20, amt), 0.78, flow) * smoothstep(0.18, 0.85, q.x);
  float spreadB = smoothstep(mix(0.60, 0.24, amt), 0.82, r.x) * (1.0 - spreadA * 0.38);

  vec3 col = obsidian;
  float boost = mix(0.45, 1.28, amt);
  col = mix(col, uColA * boost, spreadA * mix(0.32, 0.90, amt));
  col = mix(col, uColB * boost, spreadB * mix(0.28, 0.84, amt));

  // Iridescent mica ribbon glow
  vec3 micaTint = mix(uColA, uColB, smoothstep(0.25, 0.75, r.y));
  col += micaTint * micaSheen * (spreadA + spreadB) * 0.42 * amt;
  col += uColC * lace * (0.24 + 0.22 * depthLayer) * (0.35 + 0.85 * amt);

  // Two distinct sizes of shimmering suspended glitter per depth stratum
  col += sampleGlitterLayer(uv, viewDir, lightDir, 54.0 + depthLayer * 22.0, depthLayer * 17.3, amt) * (0.65 + 0.45 * amt);
  col += sampleGlitterLayer(uv, viewDir, lightDir, 96.0 + depthLayer * 30.0, depthLayer * 41.7 + 9.0, amt) * (0.55 + 0.40 * amt);

  return col;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);

  // Deep-space pitch-black backdrop with faint pigment aura
  float bgRad = length(uv);
  vec3 bg = vec3(0.012, 0.012, 0.024);
  bg += uColA * (0.04 + 0.05 * uAmount) * exp(-bgRad * 2.5);
  bg += uColB * (0.03 + 0.04 * uAmount) * exp(-length(uv - vec2(-0.28, 0.22)) * 2.9);

  vec3 ro = vec3(0.0, 0.0, 3.20);
  vec3 rd = normalize(vec3(uv, -1.78));

  mat2 rx = rot2(uRot.x);
  mat2 ry = rot2(uRot.y);

  vec3 rRo = ro;
  vec3 rRd = rd;
  rRo.yz = rx * rRo.yz;
  rRd.yz = rx * rRd.yz;
  rRo.xz = ry * rRo.xz;
  rRd.xz = ry * rRd.xz;

  float t = 0.0;
  float d = 0.0;
  bool hit = false;
  for (int i = 0; i < 64; i++) {
    vec3 p = rRo + rRd * t;
    d = sdResinSlab(p);
    if (d < 0.0014) {
      hit = true;
      break;
    }
    if (t > 6.2) break;
    t += d * 0.92;
  }

  vec3 col = bg;

  if (hit) {
    vec3 p = rRo + rRd * t;
    vec3 n = calcNormal(p);
    vec3 v = -rRd;

    vec3 keyLight = normalize(vec3(0.60 + uPointer.x * 0.70, 0.85 + uPointer.y * 0.55, 1.35));
    vec3 rimLight = normalize(vec3(-0.85, -0.55, 0.65));

    // Refracted 3-layer parallax interior (real epoxy IOR ~1.48)
    vec3 refr = refract(rRd, n, 1.0 / 1.48);
    vec3 layer0 = samplePigmentPour(p.xy + refr.xy * 0.04, v, keyLight, 0.0);
    vec3 layer1 = samplePigmentPour(p.xy + refr.xy * 0.13, v, keyLight, 1.0);
    vec3 layer2 = samplePigmentPour(p.xy + refr.xy * 0.23, v, keyLight, 2.0);

    vec3 interior = layer0 * 0.50 + layer1 * 0.36 + layer2 * 0.26;

    // Glossy cured glass Fresnel & specular rim
    float edgeMask = 1.0 - abs(n.z);
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 3.6);
    vec3 hKey = normalize(keyLight + v);
    float specSharp = pow(max(dot(n, hKey), 0.0), 120.0);
    float specBroad = pow(max(dot(n, hKey), 0.0), 24.0);

    vec3 refl = reflect(-v, n);
    float softbox = smoothstep(0.42, 0.90, refl.y) * smoothstep(0.20, 0.88, 1.0 - abs(refl.x - 0.15));

    float rimSpec = pow(max(dot(n, normalize(rimLight + v)), 0.0), 16.0);
    vec3 rimTint = mix(uColA, uColB, smoothstep(-0.55, 0.55, p.x));

    col = interior;
    col += rimTint * (fresnel * 0.68 + edgeMask * 0.20) * (0.45 + 0.55 * uAmount);
    col += rimTint * rimSpec * 0.34;
    col += vec3(0.96, 0.97, 1.0) * (specSharp * 1.05 + specBroad * 0.18 + softbox * 0.12);

    float edgeVignette = smoothstep(1.02, 0.22, length(p.xy * vec2(0.88, 0.96)));
    col = mix(col * 0.80, col, 0.35 + 0.65 * edgeVignette);
  } else {
    float aura = exp(-max(d, 0.0) * 6.5);
    col += mix(uColA, uColB, vUv.x) * aura * (0.09 + 0.09 * uAmount);
  }

  // Vibrant jewel tone-mapping preserving crisp highlights
  col = col / (col + vec3(0.76));
  col = pow(max(col, 0.0), vec3(0.90));

  gl_FragColor = vec4(col, 1.0);
}
`;

export function createPigmentPreview(canvas, options = {}) {
  const gl = canvas.getContext("webgl", {
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });

  const startPreset = SHOP_PIGMENTS[options.initialPreset || "galactic"] || SHOP_PIGMENTS.galactic;

  const state = {
    preset: startPreset,
    curA: [...startPreset.primary],
    curB: [...startPreset.secondary],
    curC: [...startPreset.highlight],
    curSwirl: startPreset.swirl,
    amount: typeof options.initialAmount === "number" ? options.initialAmount : 0.78,
    curAmount: typeof options.initialAmount === "number" ? options.initialAmount : 0.78,
    rotX: 0.10,
    rotY: -0.18,
    targetRotX: 0.10,
    targetRotY: -0.18,
    pointerX: 0,
    pointerY: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    reducedMotion: Boolean(options.reducedMotion),
    time: 0,
    raf: 0,
  };

  const clampTilt = (val) => Math.max(-MAX_TILT, Math.min(MAX_TILT, val));

  function setPreset(key) {
    const next = SHOP_PIGMENTS[key];
    if (!next) return;
    state.preset = next;
  }

  function setAmount(normalized) {
    state.amount = Math.max(0.15, Math.min(1.0, normalized));
  }

  function setReducedMotion(flag) {
    state.reducedMotion = Boolean(flag);
  }

  // Drag-to-orbit strictly clamped to ±45 degrees from center (zero ripple)
  const parent = canvas.parentElement || canvas;

  parent.addEventListener("pointerdown", (e) => {
    state.dragging = true;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    if (parent.setPointerCapture) {
      try {
        parent.setPointerCapture(e.pointerId);
      } catch {
        // Ignore synthetic pointer capture issues
      }
    }
  });

  parent.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      state.pointerX = Math.max(-1, Math.min(1, nx));
      state.pointerY = Math.max(-1, Math.min(1, ny));
    }

    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;

    state.targetRotY = clampTilt(state.targetRotY + dx * 0.0055);
    state.targetRotX = clampTilt(state.targetRotX + dy * 0.0055);
  });

  const endDrag = () => {
    state.dragging = false;
  };
  parent.addEventListener("pointerup", endDrag);
  parent.addEventListener("pointercancel", endDrag);
  window.addEventListener("pointerup", endDrag);

  // Graceful 2D fallback if WebGL is unavailable
  if (!gl) {
    const ctx = canvas.getContext("2d");
    const drawFallback = () => {
      if (!ctx) return;
      const w = Math.max(1, canvas.clientWidth);
      const h = Math.max(1, canvas.clientHeight);
      canvas.width = w;
      canvas.height = h;
      const g = ctx.createRadialGradient(w * 0.5, h * 0.45, 10, w * 0.5, h * 0.5, w * 0.55);
      const a = state.preset.primary.map((v) => Math.round(v * 255));
      const b = state.preset.secondary.map((v) => Math.round(v * 255));
      g.addColorStop(0, `rgba(${a[0]},${a[1]},${a[2]},${0.55 * state.amount})`);
      g.addColorStop(0.55, `rgba(${b[0]},${b[1]},${b[2]},${0.40 * state.amount})`);
      g.addColorStop(1, "#040409");
      ctx.fillStyle = "#040409";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    };
    drawFallback();
    window.addEventListener("resize", drawFallback);
    return {
      setPreset(k) {
        setPreset(k);
        drawFallback();
      },
      setAmount(v) {
        setAmount(v);
        drawFallback();
      },
      setReducedMotion,
    };
  }

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error("Pigment shader error:", gl.getShaderInfoLog(shader));
      return null;
    }
    return shader;
  }

  const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vs || !fs) return { setPreset, setAmount, setReducedMotion };

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("Pigment link error:", gl.getProgramInfoLog(program));
    return { setPreset, setAmount, setReducedMotion };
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
    amount: gl.getUniformLocation(program, "uAmount"),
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

    const lerp = Math.min(1, dt * 5.0);
    for (let i = 0; i < 3; i++) {
      state.curA[i] += (state.preset.primary[i] - state.curA[i]) * lerp;
      state.curB[i] += (state.preset.secondary[i] - state.curB[i]) * lerp;
      state.curC[i] += (state.preset.highlight[i] - state.curC[i]) * lerp;
    }
    state.curSwirl += (state.preset.swirl - state.curSwirl) * lerp;
    state.curAmount += (state.amount - state.curAmount) * Math.min(1, dt * 9.0);

    // Subtle breathing hover strictly within ±45 degrees
    const idleY = state.reducedMotion ? -0.14 : Math.sin(state.time * 0.45) * 0.14;
    const idleX = state.reducedMotion ? 0.08 : Math.cos(state.time * 0.36) * 0.07 + 0.06;

    const desiredY = state.dragging
      ? state.targetRotY
      : clampTilt(state.targetRotY * 0.55 + idleY + state.pointerX * 0.14);
    const desiredX = state.dragging
      ? state.targetRotX
      : clampTilt(state.targetRotX * 0.55 + idleX - state.pointerY * 0.11);

    const spring = Math.min(1, dt * (state.dragging ? 12.0 : 5.5));
    state.rotY = clampTilt(state.rotY + (desiredY - state.rotY) * spring);
    state.rotX = clampTilt(state.rotX + (desiredX - state.rotX) * spring);

    gl.uniform2f(loc.res, canvas.width, canvas.height);
    gl.uniform1f(loc.time, state.time);
    gl.uniform2f(loc.rot, state.rotX, state.rotY);
    gl.uniform2f(loc.pointer, state.pointerX, state.pointerY);
    gl.uniform1f(loc.amount, state.curAmount);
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
    setAmount,
    setReducedMotion,
    destroy() {
      cancelAnimationFrame(state.raf);
    },
  };
}
