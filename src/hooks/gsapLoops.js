import gsap from "gsap";

const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Infinite horizontal scroll for a marquee track (expects a doubled child list). */
export function marqueeLoop(el, { duration = 28 } = {}) {
  if (!el || reduceMotion()) return null;
  return gsap.to(el, { xPercent: -50, duration, ease: "none", repeat: -1 });
}

/** Soft opacity breathing for lattice / connection lines, staggered. */
export function pulseLoop(els, { duration = 1.8, stagger = 0.2 } = {}) {
  if (!els || reduceMotion()) return null;
  return gsap.to(els, {
    opacity: 0.6,
    duration,
    stagger,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
}

/** Radar-style expanding ping ring (scale + fade). */
export function pingLoop(el, { duration = 2.2, delay = 0 } = {}) {
  if (!el || reduceMotion()) return null;
  return gsap.fromTo(
    el,
    { scale: 0.6, opacity: 0.7 },
    { scale: 1.6, opacity: 0, duration, delay, repeat: -1, ease: "power1.out", transformOrigin: "center" }
  );
}

/** Flowing dash-offset animation for connection-map paths. */
export function dashFlowLoop(el, { duration = 3, delay = 0 } = {}) {
  if (!el || reduceMotion()) return null;
  return gsap.to(el, { strokeDashoffset: -40, duration, delay, repeat: -1, ease: "none" });
}

/** Gentle vertical float for floating badges/nodes. */
export function floatLoop(el, { duration = 4.5, delay = 0, distance = 8 } = {}) {
  if (!el || reduceMotion()) return null;
  return gsap.to(el, {
    y: -distance,
    duration,
    delay,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
}
