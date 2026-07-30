import React from "react";
import { C } from "../lib/theme";
import { ABOUT_PILLARS, IMG, unsplash } from "../data/content";
import Reveal from "./Reveal";

function AboutPhoto() {
  return (
    <div className="relative">
      {/* Accent shapes behind the photo, continuing the brand lattice motif */}
      <div
        className="absolute -top-6 -left-6 w-32 h-32 rounded-3xl -z-10"
        style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.blueDeep})`, opacity: 0.18 }}
      />
      <div
        className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full -z-10"
        style={{ background: `linear-gradient(135deg, ${C.green}, ${C.greenDeep})`, opacity: 0.16 }}
      />

      <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5]" style={{ boxShadow: "0 30px 60px -24px rgba(8,25,43,0.28)" }}>
        <img src={unsplash(IMG.about, 1000)} alt="ConektionProjekt consultants collaborating in the office" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(200deg, transparent 55%, ${C.ink}55 100%)` }} />
      </div>

      <div
        className="absolute -bottom-7 -left-5 sm:-left-8 rounded-2xl px-6 py-5 max-w-[220px]"
        style={{ background: C.ink, boxShadow: "0 20px 40px -16px rgba(8,25,43,0.4)" }}
      >
        <div className="text-[24px] font-semibold text-white">15+ Years</div>
        <div className="mt-1 text-[12px]" style={{ color: C.slateLight }}>of connecting people to opportunity</div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32" style={{ background: C.bg }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-20 items-center">
        <Reveal x={-50} y={0} className="order-2 lg:order-1">
          <AboutPhoto />
        </Reveal>
        <div className="order-1 lg:order-2">
          <Reveal x={50} y={0} className="text-[12px] font-semibold tracking-[0.18em]" style={{ color: C.blueDeep }}>
            WHO WE ARE
          </Reveal>
          <Reveal x={50} y={0} delay={60}>
            <h2 className="mt-3 text-[32px] sm:text-[40px] font-semibold tracking-tight" style={{ color: C.ink }}>
              About ConektionProjekt
            </h2>
          </Reveal>
          <Reveal x={50} y={0} delay={120}>
            <p className="mt-6 text-[15.5px] leading-relaxed" style={{ color: C.slate }}>
              ConektionProjekt delivers tailored recruitment solutions for companies seeking qualified professionals across multiple industries.
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed" style={{ color: C.slate }}>
              We simplify international hiring with an efficient recruitment workflow, experienced consultants, and comprehensive support &mdash; from the first job spec to the first day on the ground.
            </p>
          </Reveal>
          <Reveal x={50} y={0} delay={200} className="mt-9 grid grid-cols-2 gap-3.5">
            {ABOUT_PILLARS.map((p, i) => (
              <div
                key={p}
                className="flex items-center gap-2.5 px-4 py-3.5 rounded-xl bg-white transition-all hover:-translate-y-0.5"
                style={{ border: `1px solid ${C.bgLine}`, boxShadow: "0 1px 2px rgba(8,25,43,0.04)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: i % 2 ? C.green : C.blue }} />
                <span className="text-[13.5px] font-semibold" style={{ color: C.ink }}>{p}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
