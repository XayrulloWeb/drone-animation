const FRAME_COUNT = 240;
const framePath = (index) => new URL(`./assets/frame_${String(index).padStart(3, "0")}.webp`, window.location.href).href;

const canvas = document.querySelector("#drone-canvas");
const ctx = canvas.getContext("2d");
const loadingLayer = document.querySelector("#loading-layer");
const loadingText = document.querySelector("#loading-text");
const countEls = Array.from(document.querySelectorAll(".count"));

const state = {
  frame: 0,
  targetFrame: 0,
  loaded: 0,
  firstDrawable: null,
  dpr: Math.min(window.devicePixelRatio || 1, 2),
  shake: 0,
  zoom: 1.02,
  panX: 0,
  panY: 0,
};

const frames = Array.from({ length: FRAME_COUNT }, (_, index) => {
  const image = new Image();
  image.decoding = "async";
  image.src = framePath(index + 1);

  image.onload = () => {
    state.loaded += 1;
    if (!state.firstDrawable) {
      state.firstDrawable = image;
      renderFrame();
    }

    const percent = Math.round((state.loaded / FRAME_COUNT) * 100);
    loadingText.textContent = `Parvoz kadrlari yuklanmoqda ${percent}%`;

    if (state.loaded >= FRAME_COUNT) {
      loadingLayer.classList.add("is-hidden");
      renderFrame();
    }
  };

  image.onerror = () => {
    state.loaded += 1;
    const percent = Math.round((state.loaded / FRAME_COUNT) * 100);
    loadingText.textContent = `Parvoz kadrlari yuklanmoqda ${percent}%`;
    if (state.loaded >= FRAME_COUNT) loadingLayer.classList.add("is-hidden");
  };

  return image;
});

function resizeCanvas() {
  state.dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * state.dpr);
  canvas.height = Math.round(window.innerHeight * state.dpr);
  renderFrame();
}

function drawCover(image, alpha = 1) {
  if (!image || !image.complete || !image.naturalWidth) return;

  const canvasWidth = canvas.width;
  const canvasHeight = canvas.height;
  const imageWidth = image.naturalWidth;
  const imageHeight = image.naturalHeight;
  const scale = Math.max(canvasWidth / imageWidth, canvasHeight / imageHeight) * state.zoom;
  const drawWidth = imageWidth * scale;
  const drawHeight = imageHeight * scale;
  const shakeX = Math.sin(performance.now() * 0.006) * state.shake * state.dpr;
  const shakeY = Math.cos(performance.now() * 0.007) * state.shake * state.dpr;
  const drawX = (canvasWidth - drawWidth) / 2 + state.panX * state.dpr + shakeX;
  const drawY = (canvasHeight - drawHeight) / 2 + state.panY * state.dpr + shakeY;

  ctx.globalAlpha = alpha;
  ctx.drawImage(image, drawX, drawY, drawWidth, drawHeight);
  ctx.globalAlpha = 1;
}

function renderFrame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const currentIndex = Math.max(0, Math.min(FRAME_COUNT - 1, Math.floor(state.frame)));
  const nextIndex = Math.min(FRAME_COUNT - 1, currentIndex + 1);
  const blend = state.frame - currentIndex;
  const currentImage = frames[currentIndex]?.complete ? frames[currentIndex] : state.firstDrawable;
  const nextImage = frames[nextIndex]?.complete ? frames[nextIndex] : currentImage;

  drawCover(currentImage, 1);
  if (nextImage !== currentImage && blend > 0) drawCover(nextImage, blend);
}

function animationLoop() {
  state.frame += (state.targetFrame - state.frame) * 0.22;
  renderFrame();
  requestAnimationFrame(animationLoop);
}

resizeCanvas();
animationLoop();
window.addEventListener("resize", resizeCanvas);

const { gsap, ScrollTrigger, Lenis } = window;

if (gsap && ScrollTrigger && Lenis) {
  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    wheelMultiplier: 0.88,
  });

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  gsap.set("#drone-canvas", { autoAlpha: 0, scale: 1.01 });
  gsap.set(".scene-hero", { autoAlpha: 1, scale: 1 });
  gsap.set([".scene-scan", ".scene-payload", ".scene-safety", ".scene-final"], { autoAlpha: 0 });
  gsap.set([".compact-copy", ".metric-card", ".glass-tag", ".scan-copy", ".payload-copy", ".payload-badge", ".weather-card", ".safety-copy", ".final-copy", ".order-card", ".scene-footer"], {
    autoAlpha: 0,
    y: 18,
    scale: 0.98,
  });
  gsap.set(".building-radar", { autoAlpha: 0 });
  gsap.set(".radar-waves", { autoAlpha: 0, scale: 0.7 });
  gsap.set(".floor-glow", { autoAlpha: 0, scale: 0.72 });
  gsap.set(".hero-spotlight", { autoAlpha: 0 });

  const tl = gsap.timeline({
    defaults: { ease: "power3.out" },
    scrollTrigger: {
      trigger: ".cinematic-scroll",
      start: "top top",
      end: "+=5000",
      pin: ".pinned-scene",
      scrub: 0.55,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  tl.to(state, { targetFrame: FRAME_COUNT - 1, duration: 5, ease: "none" }, 0);

  // Step 1: launch title zoom-through and floor ignition.
  tl.to(".scene-hero", { scale: 1.08, autoAlpha: 0, duration: 0.36, ease: "power2.inOut" }, 0.04);
  tl.to("#drone-canvas", { autoAlpha: 1, scale: 1, duration: 0.34, ease: "power2.out" }, 0.08);
  tl.set(".scene-hero", { autoAlpha: 0 }, 0.46);
  tl.to(".floor-glow", { autoAlpha: 1, scale: 1, duration: 0.34 }, 0.08);
  tl.to(state, { zoom: 1.02, panX: 0, panY: 0, duration: 0.42 }, 0.0);

  // Step 2: takeoff, scan waves, GPS and metrics.
  tl.to(".scene-scan", { autoAlpha: 1, duration: 0.2 }, 0.95);
  tl.to(".radar-waves", { autoAlpha: 1, scale: 1, duration: 0.35 }, 1.02);
  tl.fromTo(".compact-copy", { y: 18, scale: 0.98, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.42 }, 1.08);
  tl.fromTo(".metric-card", { y: 18, scale: 0.98, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, stagger: 0.08, duration: 0.46 }, 1.12);
  tl.fromTo(".glass-tag", { scale: 0.92, autoAlpha: 0, y: 12 }, { scale: 1, autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.38 }, 1.22);
  tl.fromTo(".scan-copy", { y: 18, scale: 0.98, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.38 }, 1.28);
  tl.to(".deep-grid", { y: "-16vh", duration: 1.05, ease: "none" }, 1.0);
  tl.to(state, { zoom: 1.12, panY: -8, duration: 1.0 }, 1.0);

  countEls.forEach((element) => {
    const counter = { value: 0 };
    const target = Number(element.dataset.target || 0);
    tl.to(
      counter,
      {
        value: target,
        duration: 0.48,
        ease: "power2.out",
        onUpdate: () => {
          element.textContent = String(Math.round(counter.value));
        },
      },
      1.18,
    );
  });

  // Step 3: macro payload.
  tl.to([".compact-copy", ".metric-card", ".glass-tag", ".scan-copy", ".radar-waves"], { autoAlpha: 0, y: -24, duration: 0.28, stagger: 0.02 }, 1.9);
  tl.to(".scene-scan", { autoAlpha: 0, duration: 0.12 }, 2.0);
  tl.to(".scene-payload", { autoAlpha: 1, duration: 0.2 }, 2.05);
  tl.fromTo(".payload-copy", { y: 18, scale: 0.98, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.45 }, 2.1);
  tl.fromTo(".payload-badge", { scale: 0.84, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.38 }, 2.24);
  tl.to(state, { zoom: 1.26, panX: -42, panY: 34, shake: 3, duration: 0.86, ease: "power2.inOut" }, 2.05);

  // Step 4: safety and maneuver.
  tl.to([".payload-copy", ".payload-badge"], { autoAlpha: 0, y: -28, duration: 0.3 }, 3.0);
  tl.to(".scene-payload", { autoAlpha: 0, duration: 0.12 }, 3.06);
  tl.to(".scene-safety", { autoAlpha: 1, duration: 0.2 }, 3.12);
  tl.fromTo(".weather-card", { y: 18, scale: 0.98, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.42 }, 3.18);
  tl.fromTo(".safety-copy", { y: 18, scale: 0.98, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.46 }, 3.26);
  tl.to(".building-radar", { autoAlpha: 1, duration: 0.5 }, 3.2);
  tl.to("#drone-canvas", { rotate: -2.6, duration: 0.55 }, 3.2);
  tl.to(state, { zoom: 1.02, panX: 40, panY: -8, shake: 0, duration: 0.95, ease: "power2.inOut" }, 3.08);
  tl.to(".deep-grid", { y: "-28vh", duration: 0.8, ease: "none" }, 3.2);

  // Step 5: hero final and CTA.
  tl.to([".weather-card", ".safety-copy", ".building-radar"], { autoAlpha: 0, y: -26, duration: 0.34 }, 4.02);
  tl.to(".scene-safety", { autoAlpha: 0, duration: 0.12 }, 4.12);
  tl.to("#drone-canvas", { rotate: 0, duration: 0.35 }, 4.1);
  tl.to(".hero-spotlight", { autoAlpha: 1, duration: 0.48 }, 4.18);
  tl.to(state, { zoom: 1.12, panX: 0, panY: 4, duration: 0.72, ease: "power2.inOut" }, 4.12);
  tl.to(".scene-final", { autoAlpha: 1, duration: 0.2 }, 4.26);
  tl.fromTo(".final-copy", { y: 18, scale: 0.98, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.46 }, 4.32);
  tl.fromTo(".order-card", { y: 18, scale: 0.98, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.46 }, 4.42);
  tl.fromTo(".scene-footer", { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.36 }, 4.58);

  ScrollTrigger.refresh();
} else {
  document.body.classList.add("no-motion-libraries");

  const syncFrameToScroll = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    state.targetFrame = progress * (FRAME_COUNT - 1);
  };

  syncFrameToScroll();
  window.addEventListener("scroll", syncFrameToScroll, { passive: true });
}
