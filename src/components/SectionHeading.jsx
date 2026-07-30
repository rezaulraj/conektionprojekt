import React from "react";
import Reveal from "./Reveal";
import { C } from "../lib/theme";

export default function SectionHeading({ eyebrow, title, sub, light }) {
  return (
    <div className="max-w-2xl">
      <Reveal className="text-[12px] font-semibold tracking-[0.18em]" style={{ color: light ? C.green : C.blueDeep }}>
        {eyebrow}
      </Reveal>
      <Reveal delay={60}>
        <h2 className="mt-3 text-[32px] sm:text-[40px] font-semibold tracking-tight" style={{ color: light ? "white" : C.ink }}>
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={120}>
          <p className="mt-4 text-[15.5px] leading-relaxed" style={{ color: light ? C.slateLight : C.slate }}>
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}
