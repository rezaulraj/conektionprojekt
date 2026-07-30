import React, { useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import gsap from "gsap";
import { C } from "../lib/theme";
import { FAQS } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function FAQItem({ item, isOpen, onToggle, delay }) {
  const bodyRef = useRef(null);

  const animate = (opening) => {
    const el = bodyRef.current;
    if (!el) return;
    if (opening) {
      gsap.set(el, { height: "auto" });
      const h = el.offsetHeight;
      gsap.fromTo(el, { height: 0 }, { height: h, duration: 0.35, ease: "power2.out", onComplete: () => gsap.set(el, { height: "auto" }) });
    } else {
      gsap.to(el, { height: 0, duration: 0.3, ease: "power2.in" });
    }
  };

  const handleClick = () => {
    onToggle();
    animate(!isOpen);
  };

  return (
    <Reveal delay={delay} className="rounded-2xl overflow-hidden bg-white" style={{ border: `1px solid ${C.bgLine}` }}>
      <button onClick={handleClick} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
        <span className="text-[15px] font-semibold" style={{ color: C.ink }}>{item.q}</span>
        <FiChevronDown className="shrink-0 transition-transform duration-300" style={{ transform: isOpen ? "rotate(180deg)" : "none", color: C.blueDeep }} />
      </button>
      <div ref={bodyRef} className="overflow-hidden" style={{ height: isOpen ? "auto" : 0 }}>
        <p className="px-6 pb-5 text-[13.5px] leading-relaxed" style={{ color: C.slate }}>{item.a}</p>
      </div>
    </Reveal>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="py-24 lg:py-32" style={{ background: C.bg }}>
      <div className="max-w-3xl mx-auto px-6 lg:px-10">
        <SectionHeading eyebrow="QUESTIONS" title="Frequently Asked Questions" />
        <div className="mt-12 flex flex-col gap-3">
          {FAQS.map((f, i) => (
            <FAQItem key={f.q} item={f} isOpen={open === i} onToggle={() => setOpen(open === i ? -1 : i)} delay={i * 40} />
          ))}
        </div>
      </div>
    </section>
  );
}
