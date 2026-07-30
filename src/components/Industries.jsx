import React from "react";
import { C } from "../lib/theme";
import { INDUSTRIES, unsplash } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Industries() {
  return (
    <section id="industries" className="py-24 lg:py-32" style={{ background: C.bg }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="WHERE WE WORK"
          title="Industries We Serve"
          sub="Nine sectors, one dedicated approach. Hover a card to see the roles we place most often."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {INDUSTRIES.map((ind, i) => (
            <Reveal
              key={ind.label}
              delay={Math.floor(i / 3) * 60}
              x={i % 3 === 0 ? -50 : i % 3 === 2 ? 50 : 0}
              y={i % 3 === 1 ? 24 : 0}
              className="group relative rounded-2xl h-56 overflow-hidden cursor-default transition-transform duration-300 hover:-translate-y-1.5"
            >
              <img
                src={unsplash(ind.img, 900)}
                alt={ind.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div
                className="absolute inset-0 transition-all duration-300"
                style={{ background: `linear-gradient(190deg, ${C.ink}33 0%, ${C.ink}CC 100%)` }}
              />

              {/* Icon + label, default state */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between transition-opacity duration-300 group-hover:opacity-0">
                <ind.icon className="text-[26px]" style={{ color: i % 2 ? C.green : C.blue }} />
                <span className="text-[16px] font-semibold text-white">{ind.label}</span>
              </div>

              {/* Roles we recruit, revealed on hover */}
              <div
                className="absolute inset-0 p-6 flex flex-col justify-center gap-2.5 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                style={{ background: `${C.ink}E6` }}
              >
                <span className="text-[11px] font-semibold tracking-[0.14em]" style={{ color: i % 2 ? C.green : C.blue }}>
                  ROLES WE RECRUIT
                </span>
                <span className="text-[16px] font-semibold text-white mb-1">{ind.label}</span>
                <ul className="flex flex-col gap-1.5">
                  {ind.roles.map((r) => (
                    <li key={r} className="text-[13px] text-white/85 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full shrink-0" style={{ background: i % 2 ? C.green : C.blue }} />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
