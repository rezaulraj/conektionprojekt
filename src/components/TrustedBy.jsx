import React, { useEffect, useRef } from "react";
import { C } from "../lib/theme";
import { TRUSTED_SECTORS } from "../data/content";
import { marqueeLoop } from "../hooks/gsapLoops";

export default function TrustedBy() {
  const trackRef = useRef(null);
  const row = [...TRUSTED_SECTORS, ...TRUSTED_SECTORS];

  useEffect(() => {
    const tween = marqueeLoop(trackRef.current, { duration: 28 });
    return () => tween?.kill();
  }, []);

  return (
    <section className="pt-24 pb-12 lg:pt-28 border-b" style={{ background: C.bg, borderColor: C.bgLine }}>
      <p className="text-center text-[12px] font-semibold tracking-[0.18em] mb-8" style={{ color: C.slateLight }}>
        TRUSTED ACROSS EVERY MAJOR SECTOR
      </p>
      <div className="relative overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-20 z-10" style={{ background: `linear-gradient(90deg, ${C.bg}, transparent)` }} />
        <div className="absolute inset-y-0 right-0 w-20 z-10" style={{ background: `linear-gradient(270deg, ${C.bg}, transparent)` }} />
        <div ref={trackRef} className="flex gap-4 w-max">
          {row.map((s, i) => (
            <div key={i} className="flex items-center gap-2.5 px-5 py-3 rounded-xl shrink-0" style={{ background: "white", border: `1px solid ${C.bgLine}` }}>
              <s.icon style={{ color: i % 2 ? C.green : C.blue }} className="text-[17px]" />
              <span className="text-[13.5px] font-semibold" style={{ color: C.slate }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
