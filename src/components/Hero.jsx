import React, { useEffect, useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import { C } from "../lib/theme";
import { HERO_STATS, IMG, unsplash } from "../data/content";
import Reveal from "./Reveal";
import Counter from "./Counter";
import { pulseLoop } from "../hooks/gsapLoops";

const NODES = [
  [8, 20], [22, 10], [40, 30], [55, 14], [70, 26], [85, 12], [95, 32],
  [15, 55], [33, 68], [50, 52], [66, 70], [80, 58], [92, 74], [5, 80], [45, 90],
];
const EDGES = [[0,2],[2,4],[4,6],[1,2],[3,4],[5,6],[7,9],[9,11],[8,9],[10,11],[12,13],[9,14],[2,9]];

/** Lattice motif drifting over the hero photo — echoes the "Conektion" name. */
function LatticeBG() {
  const groupRef = useRef(null);
  useEffect(() => {
    const lines = groupRef.current?.querySelectorAll(".lattice-line");
    const tween = pulseLoop(lines, { duration: 3.5, stagger: 0.15 });
    return () => tween?.kill();
  }, []);

  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full opacity-[0.5]">
      <g ref={groupRef}>
        {EDGES.map(([a, b], i) => (
          <line key={i} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]}
            stroke="url(#latGrad)" strokeWidth="0.15" className="lattice-line" opacity="0.15" />
        ))}
      </g>
      {NODES.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="0.5" fill={i % 3 === 0 ? C.green : C.blue} opacity="0.85" />
      ))}
      <defs>
        <linearGradient id="latGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.blue} />
          <stop offset="100%" stopColor={C.green} />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* Full-bleed Unsplash photo */}
      <div className="absolute inset-0">
        <img
          src={unsplash(IMG.hero, 2000)}
          alt=""
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(190deg, ${C.ink}F2 0%, ${C.ink2}E6 25%, ${C.ink3}CC 50%)` }}
        />
      </div>
      <LatticeBG />

      <div className="relative pt-32 pb-40 lg:pt-44 lg:pb-52">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl">
            <Reveal
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-7"
              style={{ background: "rgba(137,184,68,0.14)", border: "1px solid rgba(137,184,68,0.4)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: C.green }} />
              <span className="text-[12px] font-semibold tracking-wide" style={{ color: C.green }}>
                GLOBAL EXECUTIVE SEARCH &amp; WORKFORCE SOLUTIONS
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="text-[38px] sm:text-[48px] lg:text-[58px] font-semibold leading-[1.06] tracking-tight text-white">
                Connecting Exceptional Talent<br />
                With{" "}
                <span style={{ background: `linear-gradient(95deg, ${C.blue}, ${C.green})`, WebkitBackgroundClip: "text", color: "transparent" }}>
                  Forward&#8209;Thinking
                </span>{" "}
                Companies
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 text-[16px] sm:text-[17.5px] leading-relaxed max-w-xl" style={{ color: "rgba(255,255,255,0.78)" }}>
                Helping businesses recruit skilled professionals worldwide through efficient sourcing, screening, documentation, and onboarding &mdash; from first requirement to first day on site.
              </p>
            </Reveal>

            <Reveal delay={240} className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-[14.5px] text-white transition-transform hover:-translate-y-0.5"
                style={{ background: `linear-gradient(100deg, ${C.blue}, ${C.blueDeep})`, boxShadow: "0 10px 30px -8px rgba(27,155,226,0.55)" }}
              >
                Hire Talent <FiArrowRight />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-[14.5px] text-white/90 border border-white/25 hover:bg-white/10 transition-colors"
              >
                Explore Services
              </a>
            </Reveal>
          </div>
        </div>

        {/* Floating stats card, half on the photo / half on the cream divider below */}
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal delay={320} className="absolute -bottom-[68px] left-6 right-6 lg:left-10 lg:right-10">
            <div
              className="rounded-3xl px-6 sm:px-10 py-7 grid grid-cols-2 sm:grid-cols-4 gap-6"
              style={{ background: "white", boxShadow: "0 24px 60px -20px rgba(8,25,43,0.35)" }}
            >
              {HERO_STATS.map((s) => (
                <div key={s.label}>
                  <div className="text-[26px] sm:text-[30px] font-semibold tabular-nums" style={{ color: C.ink }}>
                    <Counter value={s.value} suffix={s.suffix} compact={s.compact} />
                  </div>
                  <div className="mt-1 text-[12px] font-medium" style={{ color: C.slate }}>{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Angled cream shape cutting into the photo, leading into the next section */}
      <svg
        className="absolute -bottom-px left-0 w-full"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        style={{ height: 90 }}
      >
        <path d="M0,120 L1440,40 L1440,120 Z" fill={C.bg} />
      </svg>
    </section>
  );
}
