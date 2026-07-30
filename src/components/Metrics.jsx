import React from "react";
import { C } from "../lib/theme";
import { METRICS } from "../data/content";
import Reveal from "./Reveal";
import Counter from "./Counter";

export default function Metrics() {
  return (
    <section className="py-20" style={{ background: `linear-gradient(100deg, ${C.ink} 0%, ${C.ink3} 100%)` }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 gap-10">
        {METRICS.map((m) => (
          <Reveal key={m.label} className="text-center lg:text-left">
            <div className="text-[34px] sm:text-[42px] font-semibold text-white tabular-nums">
              <Counter value={m.value} suffix={m.suffix} />
            </div>
            <div className="mt-1.5 text-[13px] font-medium" style={{ color: C.slateLight }}>{m.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
