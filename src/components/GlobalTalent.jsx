import React, { useEffect, useRef } from "react";
import WorldMap from "react-svg-worldmap";
import { C } from "../lib/theme";
import { REGIONS } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { pulseLoop } from "../hooks/gsapLoops";

// One brand color per sourcing region, cycling blue/green.
const REGION_COLOR = (i) => (i % 2 === 0 ? C.blue : C.green);

// Flatten each region's representative countries into map data, tagging
// each with the region index so styleFunction can color it consistently.
const mapData = REGIONS.flatMap((r, i) =>
  r.countries.map((code) => ({ country: code, value: i }))
);

function RecruitmentWorldMap() {
  const linesRef = useRef(null);

  useEffect(() => {
    const dots = linesRef.current?.querySelectorAll(".legend-dot");
    const tween = pulseLoop(dots, { duration: 2.6, stagger: 0.25 });
    return () => tween?.kill();
  }, []);

  return (
    <div className="relative w-full">
      <div className="opacity-95">
        <WorldMap
          size="responsive"
          color={C.blueDeep}
          backgroundColor="transparent"
          borderColor={`${C.ink3}`}
          strokeOpacity={0.6}
          richInteraction
          tooltipBgColor={C.ink}
          tooltipTextColor="white"
          data={mapData}
          styleFunction={(ctx) => ({
            fill: ctx.countryValue !== undefined ? REGION_COLOR(ctx.countryValue) : "rgba(255,255,255,0.08)",
            fillOpacity: ctx.countryValue !== undefined ? 0.85 : 1,
            stroke: C.ink3,
            strokeWidth: 0.4,
            cursor: ctx.countryValue !== undefined ? "pointer" : "default",
          })}
          tooltipTextFunction={(ctx) =>
            ctx.countryValue !== undefined ? `${ctx.countryName} — active sourcing corridor` : ctx.countryName
          }
        />
      </div>

      {/* Legend, doubling as the region key */}
      <div ref={linesRef} className="mt-2 flex flex-wrap gap-x-6 gap-y-2 justify-center">
        {REGIONS.map((r, i) => (
          <div key={r.name} className="flex items-center gap-2">
            <span className="legend-dot w-2.5 h-2.5 rounded-full" style={{ background: REGION_COLOR(i) }} />
            <span className="text-[12px] font-medium" style={{ color: C.slateLight }}>{r.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GlobalTalent() {
  return (
    <section id="global-talent" className="py-24 lg:py-32 relative overflow-hidden" style={{ background: `linear-gradient(175deg, ${C.ink} 0%, ${C.ink2} 100%)` }}>
      {/* Angled seam from the cream Industries section above */}
      <svg className="absolute -top-px left-0 w-full" viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ height: 64 }}>
        <path d="M0,0 L1440,0 L1440,60 L0,0 Z" fill={C.bg} />
      </svg>
      {/* Angled seam into the white Process section below */}
      <svg className="absolute -bottom-px left-0 w-full" viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ height: 64 }}>
        <path d="M0,80 L1440,80 L1440,20 L0,80 Z" fill="white" />
      </svg>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionHeading
            light
            eyebrow="OUR NETWORK"
            title="Sourcing Professionals Across Multiple Regions"
            sub="Highlighted countries mark our active sourcing corridors — hover the map to see where your next hire could come from."
          />
          <Reveal delay={160} className="mt-8 grid grid-cols-2 gap-4 max-w-md">
            {REGIONS.map((r) => (
              <div key={r.name} className="px-4 py-3 rounded-xl" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                <div className="text-[15px] font-semibold text-white">{r.name}</div>
                <div className="text-[12px]" style={{ color: C.slateLight }}>{r.count} candidates</div>
              </div>
            ))}
          </Reveal>
        </div>
        <Reveal delay={100} x={60} y={0}>
          <RecruitmentWorldMap />
        </Reveal>
      </div>
    </section>
  );
}
