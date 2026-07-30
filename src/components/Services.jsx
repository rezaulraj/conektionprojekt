import React from "react";
import { C } from "../lib/theme";
import { SERVICES } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32" style={{ background: "white" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="WHAT WE DO"
          title="Core Recruitment Services"
          sub="End-to-end hiring support, built for the realities of cross-border workforce deployment."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <Reveal
              key={s.title}
              delay={Math.floor(i / 3) * 60}
              x={i % 3 === 0 ? -50 : i % 3 === 2 ? 50 : 0}
              y={i % 3 === 1 ? 24 : 0}
              className="group relative p-6 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5"
              style={{ background: C.bg, border: `1px solid ${C.bgLine}` }}
            >
              <span className="absolute left-0 top-0 bottom-0 w-[3px] transition-all duration-300 group-hover:w-1.5" style={{ background: i % 2 ? C.green : C.blue }} />
              <div className="w-11 h-11 rounded-xl grid place-items-center mb-5 transition-transform duration-300 group-hover:scale-110" style={{ background: i % 2 ? "rgba(137,184,68,0.12)" : "rgba(27,155,226,0.12)" }}>
                <s.icon className="text-[19px]" style={{ color: i % 2 ? C.greenDeep : C.blueDeep }} />
              </div>
              <h3 className="text-[16px] font-semibold" style={{ color: C.ink }}>{s.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed" style={{ color: C.slate }}>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
