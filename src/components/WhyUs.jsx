import React from "react";
import { C } from "../lib/theme";
import { WHY_US } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 lg:py-32" style={{ background: C.bg }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading eyebrow="THE DIFFERENCE" title="Why Choose ConektionProjekt" sub="Eight commitments that shape every engagement, from first call to long-term partnership." />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_US.map((w, i) => (
            <Reveal
              key={w.title}
              delay={Math.floor(i / 4) * 70}
              x={i % 4 < 2 ? -40 : 40}
              y={0}
              className="group p-6 rounded-2xl bg-white transition-all duration-300 hover:-translate-y-1.5"
              style={{ border: `1px solid ${C.bgLine}` }}
            >
              <div className="w-11 h-11 rounded-xl grid place-items-center mb-5" style={{ background: i % 2 ? "rgba(137,184,68,0.12)" : "rgba(27,155,226,0.12)" }}>
                <w.icon className="text-[19px]" style={{ color: i % 2 ? C.greenDeep : C.blueDeep }} />
              </div>
              <h3 className="text-[15px] font-semibold" style={{ color: C.ink }}>{w.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed" style={{ color: C.slate }}>{w.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
