import React from "react";
import { FiArrowRight } from "react-icons/fi";
import { C } from "../lib/theme";
import { IMG, unsplash } from "../data/content";
import Reveal from "./Reveal";

export default function FinalCTA() {
  return (
    <section className="py-28 lg:py-36 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={unsplash(IMG.finalCta, 1800)}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(115deg, ${C.blueDeep}E6 0%, ${C.blue}CC 45%, ${C.green}D9 100%)` }}
        />
      </div>
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(white 1px, transparent 1px)", backgroundSize: "22px 22px" }} />

      {/* Angled seam from the cream FAQ section above */}
      <svg className="absolute -top-px left-0 w-full" viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ height: 64 }}>
        <path d="M0,0 L1440,0 L0,60 Z" fill={C.bg} />
      </svg>
      {/* Angled seam into the white Contact section below */}
      <svg className="absolute -bottom-px left-0 w-full" viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ height: 64 }}>
        <path d="M0,80 L1440,80 L1440,20 Z" fill="white" />
      </svg>

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <Reveal>
          <h2 className="text-[32px] sm:text-[42px] font-semibold text-white tracking-tight">Ready to Build Your Team?</h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-5 text-[16px] leading-relaxed text-white/90">
            Partner with ConektionProjekt and gain access to highly qualified professionals for your business, wherever you operate.
          </p>
        </Reveal>
        <Reveal delay={160}>
          <a
            href="#contact"
            className="mt-9 inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-[15px] transition-transform hover:-translate-y-0.5"
            style={{ background: C.ink, color: "white", boxShadow: "0 12px 30px -8px rgba(8,25,43,0.5)" }}
          >
            Schedule a Consultation <FiArrowRight />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
