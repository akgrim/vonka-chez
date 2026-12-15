/* ==========================================================================
   VONKA CHEZ — INTERACTIVE FUNNEL, 3D STUDIO SYNC & MICRO-INTERACTIONS
   ========================================================================== */

import { createResinMonolith, PIGMENT_PRESETS, renderResinPlate } from "./resin3d.js";
import { createPixelSparkleField } from "./sparkle.js";

const LANES = {
  collect: {
    id: "collect",
    code: "VC-01",
    pigment: "aurora",
    routeTag: "DESTINATION · WWW.VONKACHEZ.COM/SHOP",
    stepTitle: "Step 2 · What Kind of Original Piece Are You Collecting?",
    focuses: [
      {
        id: "geode",
        label: "Wall Geodes & Panels",
        headline: "Acquire One-of-One Glass-Cured Wall Works",
        body: "Explore available multi-layer geode panels and abstract resin pieces cured for deep specular light refraction.",
        primaryLabel: "Explore Originals on vonkachez.com",
        primaryUrl: "https://www.vonkachez.com/shop",
        secondaryLabel: "Watch Unreleased Pours on @vonka_chez",
        secondaryUrl: "https://www.instagram.com/vonka_chez/",
        note: "<strong>Collector Tip:</strong> Available originals list directly at vonkachez.com/shop, while brand-new pours appear first in @vonka_chez reels.",
        assurance: "Direct studio checkout · Hand-signed in Yardley, PA · Carefully crated",
      },
      {
        id: "table",
        label: "Aurora Tables & Trays",
        headline: "Collect Functional Resin Tables, Trays & Coasters",
        body: "Luminous Northern Lights tables, serving trays, and crystalline coaster sets poured in small studio batches.",
        primaryLabel: "Shop Functional Art on vonkachez.com",
        primaryUrl: "https://www.vonkachez.com/shop",
        secondaryLabel: "Inquire About Custom Table Size",
        secondaryUrl: "#brief",
        note: "<strong>Collector Tip:</strong> Ready-made trays and coasters ship from the shop; custom dining or coffee table dimensions start in Lane 02.",
        assurance: "Heat-resistant clear-coat resin · Small-batch studio releases",
      },
      {
        id: "macro",
        label: "Macro Photography",
        headline: "Step Into Vonka’s Light-Bending Small Worlds",
        body: "Fine-art macro photography capturing intimate refraction, botanical stillness, and luminous natural detail.",
        primaryLabel: "Browse Macro Works on vonkachez.com",
        primaryUrl: "https://www.vonkachez.com/shop",
        secondaryLabel: "Read Artist Journal",
        secondaryUrl: "https://www.vonkachez.com/blog",
        note: "<strong>Collector Tip:</strong> Pair a macro print with a glossy resin accent piece for layered matte-and-glass interior contrast.",
        assurance: "Archival fine-art printing · Direct from Vonka Chez Studio",
      },
    ],
  },

  commission: {
    id: "commission",
    code: "VC-02",
    pigment: "geode",
    routeTag: "DESTINATION · STUDIO COMMISSION DESK",
    stepTitle: "Step 2 · Where Will This Bespoke Piece Live?",
    focuses: [
      {
        id: "residence",
        label: "Private Residence",
        headline: "Commission a Centerpiece Tuned to Your Space",
        body: "Collaborate directly on scale, obsidian-or-aurora pigment balance, and edge finish for a singular residential statement.",
        primaryLabel: "Open Studio Contact on vonkachez.com",
        primaryUrl: "https://www.vonkachez.com/contact",
        secondaryLabel: "Draft My 20-Sec Brief Below",
        secondaryUrl: "#brief",
        note: "<strong>Fastest Path:</strong> Use the Brief Builder below to specify dimensions and lighting, then paste into support@vonkachez.com or @vonka_chez DM.",
        assurance: "Direct artist consultation · Custom color tests · Transparent curing timeline",
      },
      {
        id: "hospitality",
        label: "Interior Designer / Hospitality",
        headline: "Architectural Resin Installations & Trade Inquiries",
        body: "Bespoke multi-panel walls, sculptural reception tables, and luminous geode accents crafted for standout interiors.",
        primaryLabel: "Start a Trade Inquiry on vonkachez.com",
        primaryUrl: "https://www.vonkachez.com/contact",
        secondaryLabel: "Email support@vonkachez.com",
        secondaryUrl: "mailto:support@vonkachez.com?subject=Trade%20%2F%20Hospitality%20Commission%20Inquiry%20%E2%80%94%20Vonka%20Chez",
        note: "<strong>Trade Note:</strong> Share room elevation photos or finish samples when messaging to match pigment undertone accurately.",
        assurance: "Direct studio coordination · Trade & designer friendly",
      },
      {
        id: "brand",
        label: "Brand / Creative Collab",
        headline: "Partner With Vonka Chez on Featured Campaigns",
        body: "From ArtResin-caliber step-by-step features to bespoke visual campaigns and pigment showcases.",
        primaryLabel: "Message @vonka_chez on Instagram",
        primaryUrl: "https://www.instagram.com/vonka_chez/",
        secondaryLabel: "Send Press / Collab Email",
        secondaryUrl: "mailto:support@vonkachez.com?subject=Brand%20Collaboration%20%2F%20Press%20%E2%80%94%20Vonka%20Chez",
        note: "<strong>Press & Brands:</strong> Instagram DM is ideal for quick creative intros; email support@vonkachez.com for formal decks.",
        assurance: "Proven educational & visual brand partner · ArtResin featured artist",
      },
    ],
  },

  pigments: {
    id: "pigments",
    code: "VC-03",
    pigment: "abyss",
    routeTag: "DESTINATION · MAGIC PIGMENTS & TUTORIALS",
    stepTitle: "Step 2 · What Do You Want to Create in Your Studio?",
    focuses: [
      {
        id: "shop-pigments",
        label: "Shop Magic Pigments",
        headline: "Pour With Vonka’s Proprietary Magic Pigments",
        body: "Luminous colorants and studio essentials formulated for rich suspension, aurora glow, and razor-sharp resin lacing.",
        primaryLabel: "Shop Magic Pigments at vonkachez.com",
        primaryUrl: "https://www.vonkachez.com/shop",
        secondaryLabel: "See Pigments in Action on @vonka_chez",
        secondaryUrl: "https://www.instagram.com/vonka_chez/",
        note: "<strong>Maker Tip:</strong> Layer translucent cobalt and magenta mica over an obsidian base pour to unlock true 3D depth.",
        assurance: "Artist-tested studio formulas · Direct from vonkachez.com",
      },
      {
        id: "aurora-guide",
        label: "Northern Lights Technique",
        headline: "Master the Featured Northern Lights Resin Pour",
        body: "Walk step-by-step through Vonka’s renowned ArtResin collaboration for glowing aurora tables and coasters.",
        primaryLabel: "Open ArtResin Northern Lights Guide",
        primaryUrl: "https://www.artresin.com/blogs/artresin/northern-lights-resin-table-and-coasters-step-by-step-tutorial",
        secondaryLabel: "Shop Supplies on vonkachez.com",
        secondaryUrl: "https://www.vonkachez.com/shop",
        note: "<strong>Maker Tip:</strong> Follow @vonka_chez for ongoing layering reels, torch-release timing, and pigment combinations.",
        assurance: "Free step-by-step walkthrough · Featured on ArtResin",
      },
      {
        id: "ocean-lacing",
        label: "3D Waves & Geode Lacing",
        headline: "Study Live 3D Lacing & Pour Mechanics",
        body: "Watch real-time pouring cadence, heat-gun cell control, and crystalline edge builds straight from the workbench.",
        primaryLabel: "Watch Pour Reels on @vonka_chez",
        primaryUrl: "https://www.instagram.com/vonka_chez/",
        secondaryLabel: "Visit Official Website",
        secondaryUrl: "https://www.vonkachez.com/",
        note: "<strong>Maker Tip:</strong> Save process reels on Instagram and check vonkachez.com/shop whenever you need studio pigments.",
        assurance: "Open-studio educational reels · Active maker community",
      },
    ],
  },

  instagram: {
    id: "instagram",
    code: "VC-04",
    pigment: "alchemy",
    routeTag: "DESTINATION · INSTAGRAM.COM/VONKA_CHEZ",
    stepTitle: "Step 2 · Pick Your Live Studio Stream",
    focuses: [
      {
        id: "drops",
        label: "Early Drop Previews",
        headline: "Catch Wet Pours Before They Reach the Website",
        body: "See singular pieces in natural studio light as they cure — giving collectors first sight before public shop releases.",
        primaryLabel: "Follow @vonka_chez on Instagram",
        primaryUrl: "https://www.instagram.com/vonka_chez/",
        secondaryLabel: "Check Current Shop Availability",
        secondaryUrl: "https://www.vonkachez.com/shop",
        note: "<strong>Insider Cadence:</strong> Turn on post notifications on @vonka_chez to catch small-batch cures as they demold.",
        assurance: "Real studio timeline · Zero fake countdown timers",
      },
      {
        id: "reels",
        label: "Behind-the-Scenes Reels",
        headline: "Step Inside the Delaware River Studio",
        body: "Hypnotic pours, shimmering pigment swirls, demolding reveals, and daily creative alchemy in motion.",
        primaryLabel: "Watch Reels on @vonka_chez",
        primaryUrl: "https://www.instagram.com/vonka_chez/",
        secondaryLabel: "Read Studio Journal on Website",
        secondaryUrl: "https://www.vonkachez.com/blog",
        note: "<strong>Direct Access:</strong> Tap DM on @vonka_chez anytime a piece in a reel stops you in your tracks.",
        assurance: "Authentic unscripted studio process",
      },
      {
        id: "journal",
        label: "Consciousness & Journal",
        headline: "Read the Philosophy Behind the Pour",
        body: "Explore Vonka’s essays on transmutation, mindfulness, healing, and creating beauty with intention.",
        primaryLabel: "Read Journal at vonkachez.com/blog",
        primaryUrl: "https://www.vonkachez.com/blog",
        secondaryLabel: "Connect on @vonka_chez",
        secondaryUrl: "https://www.instagram.com/vonka_chez/",
        note: "<strong>Art With Consciousness:</strong> Each written piece mirrors the stillness and resonance poured into the visual works.",
        assurance: "Written directly by Vonka Chez · Yardley, PA",
      },
    ],
  },
};

const EXHIBITION_WORKS = [
  {
    id: "vc-01",
    index: "VC — 01",
    lane: "collect",
    category: "Signature Table",
    title: "Northern Lights Horizon",
    meta: "Multi-Layer Epoxy · Cobalt & Magenta Mica",
    desc: "Aurora-inspired dark-glass pour capturing drifting northern light over deep obsidian strata.",
    ctaLabel: "Shop Originals",
    ctaUrl: "https://www.vonkachez.com/shop",
    plate: { seed: 11, primary: [0.24, 0.50, 0.96], secondary: [0.84, 0.36, 0.75], accent: [0.76, 0.88, 1.0], variant: "aurora" },
  },
  {
    id: "vc-02",
    index: "VC — 02",
    lane: "commission",
    category: "Wall Geode",
    title: "Delaware Obsidian Geode",
    meta: "Sculpted Resin · Crystalline Quartz Veins",
    desc: "Concentric amethyst and indigo-black mineral bands sealed beneath a mirror-gloss resin dome.",
    ctaLabel: "Inquire Commission",
    ctaUrl: "#brief",
    plate: { seed: 23, primary: [0.80, 0.30, 0.72], secondary: [0.30, 0.44, 0.94], accent: [0.95, 0.72, 0.90], variant: "geode" },
  },
  {
    id: "vc-03",
    index: "VC — 03",
    lane: "pigments",
    category: "3D Wave Study",
    title: "Deep Abyss Lacing",
    meta: "3D Pour Resin · Pearl-Blue Cellular Foam",
    desc: "Layered oceanic indigo suspended across clear epoxy pours with crisp, delicate surface lacing.",
    ctaLabel: "Shop Magic Pigments",
    ctaUrl: "https://www.vonkachez.com/shop",
    plate: { seed: 37, primary: [0.18, 0.56, 0.98], secondary: [0.46, 0.30, 0.84], accent: [0.88, 0.93, 1.0], variant: "wave" },
  },
  {
    id: "vc-04",
    index: "VC — 04",
    lane: "instagram",
    category: "Macro Study",
    title: "Small Worlds: Refraction",
    meta: "Macro Photography · Light & Stillness",
    desc: "Intimate lens studies uncovering luminous hidden geometries and prismatic dew-light textures.",
    ctaLabel: "View on Website",
    ctaUrl: "https://www.vonkachez.com/shop",
    plate: { seed: 49, primary: [0.58, 0.32, 0.90], secondary: [0.24, 0.62, 0.96], accent: [0.96, 0.56, 0.86], variant: "geode" },
  },
  {
    id: "vc-05",
    index: "VC — 05",
    lane: "pigments",
    category: "ArtResin Feature",
    title: "Magic Pigment Nocturne",
    meta: "Studio Formula · Suspended Micro-Sparkle",
    desc: "Proprietary mica blend engineered to shimmer cleanly in dark obsidian glass without clouding.",
    ctaLabel: "Read ArtResin Guide",
    ctaUrl: "https://www.artresin.com/blogs/artresin/northern-lights-resin-table-and-coasters-step-by-step-tutorial",
    plate: { seed: 64, primary: [0.88, 0.36, 0.76], secondary: [0.22, 0.52, 0.98], accent: [0.92, 0.82, 1.0], variant: "aurora" },
  },
  {
    id: "vc-06",
    index: "VC — 06",
    lane: "instagram",
    category: "Live Studio Drop",
    title: "Art of Transmutation",
    meta: "Mixed Media · First Look on @vonka_chez",
    desc: "One-of-one conscious-art panels documented from first wet pour to final mirror cure on Instagram.",
    ctaLabel: "See Live on IG",
    ctaUrl: "https://www.instagram.com/vonka_chez/",
    plate: { seed: 82, primary: [0.34, 0.44, 0.95], secondary: [0.86, 0.32, 0.70], accent: [0.76, 0.90, 1.0], variant: "wave" },
  },
];

// ==========================================================================
// APP STATE (Synced with URL Query Params for Refresh & Back Parity)
// ==========================================================================
const params = new URLSearchParams(window.location.search);
const initialReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const appState = {
  lane: LANES[params.get("lane")] ? params.get("lane") : "collect",
  focus: params.get("focus") || "",
  pigment: PIGMENT_PRESETS[params.get("pigment")] ? params.get("pigment") : "aurora",
  filter: params.get("filter") || "all",
  hasChosenFocus: Boolean(params.get("focus")),
  hasChosenLane: Boolean(params.get("lane")),
  reducedMotion: initialReduced,
  dossier: loadDossier(),
  lastRemoved: null,
  toastTimer: null,
};

function loadDossier() {
  try {
    const raw = localStorage.getItem("vonka_chez_dossier_v1");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id) => EXHIBITION_WORKS.some((w) => w.id === id)) : [];
  } catch {
    return [];
  }
}

function saveDossier() {
  try {
    localStorage.setItem("vonka_chez_dossier_v1", JSON.stringify(appState.dossier));
  } catch {
    // Storage restricted (private browsing); in-memory dossier still works.
  }
}

function syncUrl() {
  const next = new URLSearchParams();
  next.set("lane", appState.lane);
  if (appState.focus) next.set("focus", appState.focus);
  next.set("pigment", appState.pigment);
  if (appState.filter !== "all") next.set("filter", appState.filter);
  const query = `?${next.toString()}${window.location.hash}`;
  window.history.replaceState(null, "", query);
}

// ==========================================================================
// UTILITY MICRO-INTERACTIONS (Pulse to Confirm + Blur-Crossfade Swap)
// ==========================================================================
function pulseElement(el) {
  if (!el || appState.reducedMotion) return;
  el.classList.remove("is-pulsing");
  void el.offsetWidth;
  el.classList.add("is-pulsing");
}

async function copyWithFeedback(button, text, copiedLabel = "Copied") {
  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(area);
  }

  pulseElement(button);
  const swap = button.querySelector(".icon-swap");
  const label = button.querySelector(".copy-label");
  const prevText = label ? label.textContent : "";

  if (swap) swap.classList.add("is-swapped");
  if (label && ok) label.textContent = copiedLabel;

  window.setTimeout(() => {
    if (swap) swap.classList.remove("is-swapped");
    if (label && prevText) label.textContent = prevText;
  }, 1600);
}

// ==========================================================================
// 1. INITIALIZE 3D POUR-RESIN MONOLITH & PIXEL-SPARKLE CANVAS
// ==========================================================================
const resinCanvas = document.getElementById("resin-webgl");
const sparkleCanvas = document.getElementById("sparkle-canvas");

const resinEngine = createResinMonolith(resinCanvas, {
  initialPreset: appState.pigment,
  reducedMotion: appState.reducedMotion,
});

const sparkleField = createPixelSparkleField(sparkleCanvas, {
  reducedMotion: appState.reducedMotion,
});

function selectPigment(key, shouldSyncUrl = true) {
  const preset = PIGMENT_PRESETS[key];
  if (!preset) return;
  appState.pigment = key;
  resinEngine.setPreset(key);

  const codeEl = document.getElementById("stage-preset-code");
  const nameEl = document.getElementById("stage-preset-name");
  if (codeEl) codeEl.textContent = `${preset.code} · 3D RESIN`;
  if (nameEl) nameEl.textContent = preset.label;

  document.querySelectorAll(".pigment-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.pigment === key));
  });

  if (shouldSyncUrl) syncUrl();
}

document.querySelectorAll(".pigment-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectPigment(btn.dataset.pigment);
    pulseElement(btn);
  });
});

// Motion Toggle (Honors prefers-reduced-motion + manual pause)
const motionBtn = document.getElementById("motion-toggle-btn");
const motionSwap = document.getElementById("motion-icon-swap");

function applyMotionState(flag) {
  appState.reducedMotion = Boolean(flag);
  document.body.classList.toggle("reduced-motion", appState.reducedMotion);
  resinEngine.setReducedMotion(appState.reducedMotion);
  sparkleField.setReducedMotion(appState.reducedMotion);
  if (motionBtn) {
    motionBtn.setAttribute("aria-pressed", String(appState.reducedMotion));
    motionBtn.setAttribute(
      "aria-label",
      appState.reducedMotion ? "Resume ambient motion" : "Pause ambient motion"
    );
  }
  if (motionSwap) {
    motionSwap.classList.toggle("is-swapped", appState.reducedMotion);
  }
}

applyMotionState(appState.reducedMotion);

if (motionBtn) {
  motionBtn.addEventListener("click", () => {
    applyMotionState(!appState.reducedMotion);
    pulseElement(motionBtn);
  });
}

// ==========================================================================
// 2. INTERACTIVE VISITOR LANE FUNNEL (Endowed Progress + View Transitions)
// ==========================================================================
const funnelProgressFill = document.getElementById("funnel-progress-fill");
const funnelProgressPct = document.getElementById("funnel-progress-pct");
const funnelProgressLabel = document.getElementById("funnel-progress-label");
const funnelProgressBar = document.getElementById("funnel-progressbar");
const focusStepTitle = document.getElementById("focus-step-title");
const focusChipsEl = document.getElementById("focus-chips");
const routingNoteEl = document.getElementById("routing-note");
const passRouteTag = document.getElementById("pass-route-tag");
const passCode = document.getElementById("pass-code");
const passHeadline = document.getElementById("pass-headline");
const passBody = document.getElementById("pass-body");
const passPrimaryCta = document.getElementById("pass-primary-cta");
const passPrimaryLabel = document.getElementById("pass-primary-label");
const passSecondaryCta = document.getElementById("pass-secondary-cta");
const passSecondaryLabel = document.getElementById("pass-secondary-label");
const passAssurance = document.getElementById("pass-assurance");

function updateProgressUI() {
  let pct = 25;
  let text = "Step 1 of 3 · Entry Initialized — Select Your Lane";

  if (appState.hasChosenFocus) {
    pct = 100;
    text = "Step 3 of 3 · Studio Routing Pass Ready";
  } else if (appState.hasChosenLane) {
    pct = 68;
    text = "Step 2 of 3 · Lane Locked — Refine Focus or Enter Now";
  }

  if (funnelProgressFill) funnelProgressFill.style.width = `${pct}%`;
  if (funnelProgressPct) funnelProgressPct.textContent = `${pct}%`;
  if (funnelProgressBar) funnelProgressBar.setAttribute("aria-valuenow", String(pct));
  if (funnelProgressLabel) {
    funnelProgressLabel.innerHTML = `<span class="pixel-mark pixel-mark--magenta"></span><span>${text}</span>`;
  }
}

function renderFunnel(withTransition = false) {
  const lane = LANES[appState.lane] || LANES.collect;
  const activeFocus =
    lane.focuses.find((f) => f.id === appState.focus) || lane.focuses[0];
  appState.focus = activeFocus.id;

  const paint = () => {
    document.querySelectorAll(".lane-card").forEach((card) => {
      card.setAttribute("aria-pressed", String(card.dataset.lane === lane.id));
    });

    if (focusStepTitle) focusStepTitle.textContent = lane.stepTitle;

    if (focusChipsEl) {
      focusChipsEl.innerHTML = "";
      lane.focuses.forEach((f) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "focus-chip";
        btn.textContent = f.label;
        btn.setAttribute("aria-pressed", String(f.id === activeFocus.id));
        btn.addEventListener("click", () => {
          appState.focus = f.id;
          appState.hasChosenLane = true;
          appState.hasChosenFocus = true;
          pulseElement(btn);
          renderFunnel(true);
          syncUrl();
        });
        focusChipsEl.appendChild(btn);
      });
    }

    if (routingNoteEl) routingNoteEl.innerHTML = activeFocus.note;
    if (passRouteTag) passRouteTag.textContent = lane.routeTag;
    if (passCode) passCode.textContent = `PASS · ${lane.code}`;
    if (passHeadline) passHeadline.textContent = activeFocus.headline;
    if (passBody) passBody.textContent = activeFocus.body;
    if (passAssurance) passAssurance.textContent = activeFocus.assurance;

    if (passPrimaryCta && passPrimaryLabel) {
      passPrimaryLabel.textContent = activeFocus.primaryLabel;
      passPrimaryCta.href = activeFocus.primaryUrl;
      const isInternal = activeFocus.primaryUrl.startsWith("#") || activeFocus.primaryUrl.startsWith("mailto:");
      if (isInternal) {
        passPrimaryCta.removeAttribute("target");
        passPrimaryCta.removeAttribute("rel");
      } else {
        passPrimaryCta.setAttribute("target", "_blank");
        passPrimaryCta.setAttribute("rel", "noopener noreferrer");
      }
    }

    if (passSecondaryCta && passSecondaryLabel) {
      passSecondaryLabel.textContent = activeFocus.secondaryLabel;
      passSecondaryCta.href = activeFocus.secondaryUrl;
      const isInternal = activeFocus.secondaryUrl.startsWith("#") || activeFocus.secondaryUrl.startsWith("mailto:");
      if (isInternal) {
        passSecondaryCta.removeAttribute("target");
        passSecondaryCta.removeAttribute("rel");
      } else {
        passSecondaryCta.setAttribute("target", "_blank");
        passSecondaryCta.setAttribute("rel", "noopener noreferrer");
      }
    }

    updateProgressUI();
  };

  if (withTransition && !appState.reducedMotion && document.startViewTransition) {
    document.startViewTransition(paint);
  } else {
    paint();
  }
}

document.querySelectorAll(".lane-card").forEach((card) => {
  card.addEventListener("click", () => {
    const nextLane = card.dataset.lane;
    if (!LANES[nextLane]) return;
    appState.lane = nextLane;
    appState.focus = LANES[nextLane].focuses[0].id;
    appState.hasChosenLane = true;
    selectPigment(LANES[nextLane].pigment, false);
    renderFunnel(true);
    syncUrl();
  });
});

const copyHandleBtn = document.getElementById("copy-handle-btn");
if (copyHandleBtn) {
  copyHandleBtn.addEventListener("click", () => {
    copyWithFeedback(copyHandleBtn, "@vonka_chez", "Copied @vonka_chez");
  });
}

// ==========================================================================
// 3. 3D EXHIBITION PLATES GALLERY + COLLECTOR DOSSIER (With 5-Sec Undo Toast)
// ==========================================================================
const galleryGrid = document.getElementById("gallery-grid");
const dossierCountEl = document.getElementById("dossier-count");
const dossierListEl = document.getElementById("dossier-list");
const briefDossierTag = document.getElementById("brief-dossier-tag");
const toastRegion = document.getElementById("toast-region");
const toastMessage = document.getElementById("toast-message");
const toastUndoBtn = document.getElementById("toast-undo-btn");

function showUndoToast(message, undoHandler) {
  if (!toastRegion || !toastMessage || !toastUndoBtn) return;
  toastMessage.textContent = message;
  toastUndoBtn.onclick = () => {
    undoHandler();
    hideToast();
  };
  toastRegion.classList.add("is-visible");
  window.clearTimeout(appState.toastTimer);
  appState.toastTimer = window.setTimeout(hideToast, 5000);
}

function hideToast() {
  if (!toastRegion) return;
  toastRegion.classList.remove("is-visible");
}

function renderDossier() {
  if (dossierCountEl) dossierCountEl.textContent = `(${appState.dossier.length})`;
  if (briefDossierTag) {
    briefDossierTag.textContent = `${appState.dossier.length} SAVED ${appState.dossier.length === 1 ? "STUDY" : "STUDIES"}`;
  }

  if (!dossierListEl) return;
  dossierListEl.innerHTML = "";

  if (appState.dossier.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML = `
      <span class="pixel-mark pixel-mark--blue"></span>
      <div>
        <strong style="color: var(--text-primary); display: block; margin-bottom: 4px;">Your Collector Dossier is Empty</strong>
        <span style="font-size: var(--text-sm);">Shortlist any resin study from the Exhibition to reference its palette and style in your studio inquiry.</span>
      </div>
      <a class="btn btn--secondary btn--sm" href="#works" data-close-drawer>Explore Studio Studies</a>
    `;
    empty.querySelector("[data-close-drawer]")?.addEventListener("click", closeDrawers);
    dossierListEl.appendChild(empty);
    updateBriefPreview();
    return;
  }

  appState.dossier.forEach((id) => {
    const work = EXHIBITION_WORKS.find((w) => w.id === id);
    if (!work) return;
    const item = document.createElement("div");
    item.className = "dossier-item";
    item.innerHTML = `
      <div>
        <span class="lane-index">${work.index} · ${work.category}</span>
        <div style="font-family: var(--font-display); font-size: 1.25rem; color: var(--text-primary);">${work.title}</div>
      </div>
      <button type="button" class="btn btn--ghost btn--sm" aria-label="Remove ${work.title} from Dossier">Remove</button>
    `;
    item.querySelector("button").addEventListener("click", () => {
      const idx = appState.dossier.indexOf(id);
      if (idx === -1) return;
      appState.dossier.splice(idx, 1);
      saveDossier();
      renderDossier();
      syncGallerySaveButtons();
      showUndoToast(`Removed “${work.title}” from Dossier.`, () => {
        if (!appState.dossier.includes(id)) {
          appState.dossier.splice(idx, 0, id);
          saveDossier();
          renderDossier();
          syncGallerySaveButtons();
        }
      });
    });
    dossierListEl.appendChild(item);
  });

  updateBriefPreview();
}

function toggleDossierWork(id, btn) {
  const work = EXHIBITION_WORKS.find((w) => w.id === id);
  if (!work) return;
  const idx = appState.dossier.indexOf(id);

  if (idx === -1) {
    appState.dossier.push(id);
    pulseElement(btn);
  } else {
    appState.dossier.splice(idx, 1);
    showUndoToast(`Removed “${work.title}” from Dossier.`, () => {
      if (!appState.dossier.includes(id)) {
        appState.dossier.splice(idx, 0, id);
        saveDossier();
        renderDossier();
        syncGallerySaveButtons();
      }
    });
  }

  saveDossier();
  renderDossier();
  syncGallerySaveButtons();
}

function syncGallerySaveButtons() {
  document.querySelectorAll("[data-save-work]").forEach((btn) => {
    const saved = appState.dossier.includes(btn.dataset.saveWork);
    btn.setAttribute("aria-pressed", String(saved));
    const swap = btn.querySelector(".icon-swap");
    const label = btn.querySelector(".save-label");
    if (swap) swap.classList.toggle("is-swapped", saved);
    if (label) label.textContent = saved ? "Saved" : "Save";
  });
}

function renderGallery() {
  if (!galleryGrid) return;
  galleryGrid.innerHTML = "";

  const visible =
    appState.filter === "all"
      ? EXHIBITION_WORKS
      : EXHIBITION_WORKS.filter((w) => w.lane === appState.filter);

  visible.forEach((work) => {
    const card = document.createElement("article");
    card.className = "resin-plate-card";
    const isInternal = work.ctaUrl.startsWith("#");
    const saved = appState.dossier.includes(work.id);

    card.innerHTML = `
      <div class="resin-plate-inner">
        <div class="plate-media-wrap">
          <canvas class="plate-canvas" aria-label="Pour-resin artwork study: ${work.title}"></canvas>
          <div class="plate-sheen" aria-hidden="true"></div>
          <span class="plate-cat-tag">${work.category}</span>
        </div>
        <div class="plate-body">
          <div class="plate-meta-row">
            <span class="tabular">${work.index}</span>
            <span>${work.meta}</span>
          </div>
          <h3 class="plate-title">${work.title}</h3>
          <p class="plate-desc">${work.desc}</p>
          <div class="plate-actions">
            <a
              class="btn btn--secondary btn--sm"
              href="${work.ctaUrl}"
              ${isInternal ? "" : 'target="_blank" rel="noopener noreferrer"'}
            >
              <span>${work.ctaLabel}</span>
              <svg class="icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
            </a>
            <button
              type="button"
              class="btn btn--ghost btn--sm"
              data-save-work="${work.id}"
              aria-pressed="${saved}"
            >
              <span class="icon-swap ${saved ? "is-swapped" : ""}" aria-hidden="true">
                <svg class="icon-default" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
                <svg class="icon-alt" width="15" height="15" viewBox="0 0 24 24" fill="var(--accent-magenta)" stroke="var(--accent-magenta)" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
              </span>
              <span class="save-label">${saved ? "Saved" : "Save"}</span>
            </button>
          </div>
        </div>
      </div>
    `;

    const plateCanvas = card.querySelector(".plate-canvas");
    renderResinPlate(plateCanvas, work.plate);

    // Interactive 3D Perspective Tilt + Specular Gloss Tracking
    const inner = card.querySelector(".resin-plate-inner");
    inner.addEventListener("pointermove", (e) => {
      if (appState.reducedMotion) return;
      const r = inner.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 8.5;
      const ry = (px - 0.5) * 9.5;
      inner.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`;
      inner.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      inner.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    });

    inner.addEventListener("pointerleave", () => {
      inner.style.transform = "";
    });

    const saveBtn = card.querySelector("[data-save-work]");
    saveBtn.addEventListener("click", () => toggleDossierWork(work.id, saveBtn));

    galleryGrid.appendChild(card);
  });
}

document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    appState.filter = btn.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.filter === appState.filter));
    });
    renderGallery();
    syncUrl();
  });
});

// ==========================================================================
// 4. COMMISSION BRIEF DRAFTER (Validate on Blur, Clear Live on Input)
// ==========================================================================
const briefForm = document.getElementById("brief-form");
const briefName = document.getElementById("brief-name");
const briefType = document.getElementById("brief-type");
const briefPalette = document.getElementById("brief-palette");
const briefScale = document.getElementById("brief-scale");
const briefNotes = document.getElementById("brief-notes");
const briefPreview = document.getElementById("brief-preview");
const briefMailtoBtn = document.getElementById("brief-mailto-btn");
const copyBriefBtn = document.getElementById("copy-brief-btn");

function buildBriefText() {
  const name = briefName?.value.trim() || "[Your Name]";
  const type = briefType?.value || "Bespoke Resin Commission";
  const palette = briefPalette?.value || "Obsidian Aurora";
  const scale = briefScale?.value.trim() || "Open to studio guidance";
  const notes = briefNotes?.value.trim() || "Interested in learning about availability and next steps.";

  const savedTitles = appState.dossier
    .map((id) => EXHIBITION_WORKS.find((w) => w.id === id))
    .filter(Boolean)
    .map((w) => `${w.index} ${w.title}`);

  const lines = [
    `Hello Vonka Chez Studio (@vonka_chez),`,
    ``,
    `Lane: ${type}`,
    `From: ${name}`,
    `Pigment Direction: ${palette}`,
    `Scale / Dimensions: ${scale}`,
  ];

  if (savedTitles.length > 0) {
    lines.push(`Referenced Studies: ${savedTitles.join(" · ")}`);
  }

  lines.push(`Notes: ${notes}`);
  return lines.join("\n");
}

function updateBriefPreview() {
  const text = buildBriefText();
  if (briefPreview) briefPreview.textContent = text;
  if (briefMailtoBtn) {
    const subject = encodeURIComponent(`${briefType?.value || "Studio Inquiry"} — Vonka Chez`);
    const body = encodeURIComponent(text);
    briefMailtoBtn.href = `mailto:support@vonkachez.com?subject=${subject}&body=${body}`;
  }
}

function validateField(input, errEl, message) {
  if (!input || !errEl) return true;
  const valid = input.value.trim().length >= 2;
  if (!valid) {
    input.setAttribute("aria-invalid", "true");
    errEl.textContent = message;
  } else {
    input.removeAttribute("aria-invalid");
    errEl.textContent = "";
  }
  return valid;
}

const errName = document.getElementById("err-name");
const errNotes = document.getElementById("err-notes");

// Strictly validate on blur, clear live on input
briefName?.addEventListener("blur", () => {
  validateField(briefName, errName, "Please enter your name so the studio knows who is writing.");
});

briefName?.addEventListener("input", () => {
  if (briefName.value.trim().length >= 2) {
    briefName.removeAttribute("aria-invalid");
    if (errName) errName.textContent = "";
  }
  updateBriefPreview();
});

briefNotes?.addEventListener("blur", () => {
  validateField(briefNotes, errNotes, "Share a brief line about your space, vision, or question.");
});

briefNotes?.addEventListener("input", () => {
  if (briefNotes.value.trim().length >= 2) {
    briefNotes.removeAttribute("aria-invalid");
    if (errNotes) errNotes.textContent = "";
  }
  updateBriefPreview();
});

[briefType, briefPalette, briefScale].forEach((el) => {
  el?.addEventListener("input", updateBriefPreview);
  el?.addEventListener("change", updateBriefPreview);
});

copyBriefBtn?.addEventListener("click", () => {
  copyWithFeedback(copyBriefBtn, buildBriefText(), "Brief Copied for DM");
});

briefForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const okName = validateField(briefName, errName, "Please enter your name so the studio knows who is writing.");
  const okNotes = validateField(briefNotes, errNotes, "Share a brief line about your space, vision, or question.");
  if (!okName) {
    briefName?.focus();
    return;
  }
  if (!okNotes) {
    briefNotes?.focus();
    return;
  }
  if (copyBriefBtn) {
    copyWithFeedback(copyBriefBtn, buildBriefText(), "Brief Copied for DM");
  }
});

// ==========================================================================
// 5. SLIDE-OVER DRAWERS (Stage Focus Backdrop + Keyboard Esc)
// ==========================================================================
const backdrop = document.getElementById("drawer-backdrop");
const dossierDrawer = document.getElementById("dossier-drawer");
const specimenDrawer = document.getElementById("specimen-drawer");
let lastDrawerTrigger = null;

function openDrawer(drawer, trigger) {
  closeDrawers(false);
  lastDrawerTrigger = trigger || null;
  backdrop?.classList.add("is-open");
  backdrop?.setAttribute("aria-hidden", "false");
  drawer?.classList.add("is-open");
  drawer?.setAttribute("aria-hidden", "false");
  drawer?.querySelector("button, a")?.focus();
}

function closeDrawers(restoreFocus = true) {
  backdrop?.classList.remove("is-open");
  backdrop?.setAttribute("aria-hidden", "true");
  [dossierDrawer, specimenDrawer].forEach((d) => {
    d?.classList.remove("is-open");
    d?.setAttribute("aria-hidden", "true");
  });
  if (restoreFocus && lastDrawerTrigger) {
    lastDrawerTrigger.focus();
    lastDrawerTrigger = null;
  }
}

document.getElementById("open-dossier-btn")?.addEventListener("click", (e) => {
  openDrawer(dossierDrawer, e.currentTarget);
});

document.getElementById("open-specimen-btn")?.addEventListener("click", (e) => {
  openDrawer(specimenDrawer, e.currentTarget);
});

document.getElementById("dossier-to-brief-btn")?.addEventListener("click", () => {
  closeDrawers(false);
});

backdrop?.addEventListener("click", () => closeDrawers());
document.querySelectorAll("[data-close-drawer]").forEach((btn) => {
  btn.addEventListener("click", () => closeDrawers());
});

// Keyboard shortcuts (Esc closes drawers, M toggles motion, 1-4 switches 3D pigment)
window.addEventListener("keydown", (e) => {
  const tag = document.activeElement?.tagName;
  const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

  if (e.key === "Escape") {
    closeDrawers();
    return;
  }

  if (typing || e.metaKey || e.ctrlKey || e.altKey) return;

  if (e.key.toLowerCase() === "m") {
    applyMotionState(!appState.reducedMotion);
  } else if (["1", "2", "3", "4"].includes(e.key)) {
    const keys = ["aurora", "geode", "abyss", "alchemy"];
    selectPigment(keys[Number(e.key) - 1]);
  }
});

// ==========================================================================
// 6. SCROLL MASK REVEALS & INITIAL BOOT (Zero-blank hash-jump guarantee)
// ==========================================================================
const revealEls = document.querySelectorAll(".scroll-reveal");

function revealVisibleNow() {
  const vh = window.innerHeight || 900;
  revealEls.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < vh + 140 && r.bottom > -140) {
      el.classList.add("is-visible");
    }
  });
}

if ("IntersectionObserver" in window && !appState.reducedMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "120px 0px 120px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));

  // Immediately reveal viewport & hash targets (no blank frame on direct #funnel links)
  revealVisibleNow();
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    target?.querySelectorAll(".scroll-reveal").forEach((el) => el.classList.add("is-visible"));
    window.setTimeout(revealVisibleNow, 180);
  }
  window.addEventListener("hashchange", () => {
    window.setTimeout(revealVisibleNow, 60);
  });
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// Initial Hydrate
const yearEl = document.getElementById("year-now");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

document.querySelectorAll("[data-filter]").forEach((b) => {
  b.setAttribute("aria-pressed", String(b.dataset.filter === appState.filter));
});

selectPigment(appState.pigment, false);
renderFunnel(false);
renderGallery();
renderDossier();
updateBriefPreview();
