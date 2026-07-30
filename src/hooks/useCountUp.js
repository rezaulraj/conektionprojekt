import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Animates 0 -> target once the returned ref scrolls into view. */
export function useCountUp(target, duration = 1.8) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setValue(target);
      return;
    }

    const counter = { val: 0 };
    const tween = gsap.to(counter, {
      val: target,
      duration,
      ease: "power3.out",
      onUpdate: () => setValue(Math.floor(counter.val)),
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });

    return () => tween.kill();
  }, [target, duration]);

  return [ref, value];
}
