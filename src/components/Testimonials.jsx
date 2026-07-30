import React, { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaStar } from "react-icons/fa6";
import gsap from "gsap";
import { C } from "../lib/theme";
import { TESTIMONIALS } from "../data/content";
import SectionHeading from "./SectionHeading";

const initials = (name) => name.split(" ").map((n) => n[0]).join("");

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const cardRef = useRef(null);
  const len = TESTIMONIALS.length;

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % len), 6000);
    return () => clearInterval(t);
  }, [len]);

  // Crossfade the card content whenever the active testimonial changes.
  useEffect(() => {
    if (!cardRef.current) return;
    gsap.fromTo(cardRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" });
  }, [idx]);

  const goTo = (i) => setIdx(i);
  const prev = () => setIdx((i) => (i - 1 + len) % len);
  const next = () => setIdx((i) => (i + 1) % len);

  const active = TESTIMONIALS[idx];

  return (
    <section id="testimonials" className="py-24 lg:py-32" style={{ background: "white" }}>
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <SectionHeading eyebrow="CLIENT WORDS" title="Client Testimonials" />
        <div className="mt-14 relative">
          <div ref={cardRef} className="relative rounded-3xl p-8 sm:p-12" style={{ background: C.bg, border: `1px solid ${C.bgLine}` }}>
            <div className="flex gap-1 mb-5" style={{ color: C.gold }}>
              {Array.from({ length: active.rating }).map((_, i) => (
                <FaStar key={i} className="text-[14px]" />
              ))}
            </div>
            <p className="text-[18px] sm:text-[21px] leading-relaxed font-medium" style={{ color: C.ink }}>
              &ldquo;{active.text}&rdquo;
            </p>
            <div className="mt-7 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full grid place-items-center font-semibold text-white text-[13px]" style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.green})` }}>
                {initials(active.name)}
              </div>
              <div>
                <div className="text-[14.5px] font-semibold" style={{ color: C.ink }}>{active.name}</div>
                <div className="text-[12.5px]" style={{ color: C.slate }}>{active.company}</div>
              </div>
            </div>
          </div>

          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full grid place-items-center transition-colors hover:text-white"
              style={{ border: `1px solid ${C.bgLine}`, color: C.slate }}
              onMouseEnter={(e) => (e.currentTarget.style.background = C.blue)}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <FiChevronLeft />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className="h-1.5 rounded-full transition-all"
                  style={{ width: i === idx ? 22 : 8, background: i === idx ? C.blue : C.bgLine }}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full grid place-items-center transition-colors"
              style={{ border: `1px solid ${C.bgLine}`, color: C.slate }}
              onMouseEnter={(e) => (e.currentTarget.style.background = C.blue)}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
