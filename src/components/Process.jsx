import React from "react";
import { C } from "../lib/theme";
import { PROCESS_STEPS } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Process() {
  return (
    <section id="process" className="py-24 lg:py-32" style={{ background: "white" }}>
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <SectionHeading eyebrow="HOW IT WORKS" title="Recruitment Process" sub="Eight stages, one continuous thread from requirement to retention." />
        <div className="relative mt-16">
          <div className="absolute left-[27px] sm:left-1/2 top-0 bottom-0 w-px sm:-translate-x-1/2" style={{ background: C.bgLine }} />
          <div className="flex flex-col gap-3">
            {PROCESS_STEPS.map((step, i) => {
              const leftSide = i % 2 === 0;
              return (
                <Reveal
                  key={step.title}
                  delay={(i % 4) * 60}
                  className={`relative flex sm:items-center gap-6 py-6 sm:w-1/2 ${leftSide ? "sm:pr-12 sm:self-start sm:text-right sm:flex-row-reverse" : "sm:pl-12 sm:self-end"}`}
                >
                  <div className="relative shrink-0 w-14 h-14 rounded-2xl grid place-items-center font-semibold text-[16px] z-10" style={{ background: i % 2 ? C.green : C.blue, color: "white" }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-[16.5px] font-semibold" style={{ color: C.ink }}>{step.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed max-w-xs" style={{ color: C.slate }}>{step.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
