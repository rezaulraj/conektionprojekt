import React from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

/** Wraps any element/section and reveals it on scroll via GSAP.
 * Pass `x` for a horizontal slide (negative = from the left, positive = from
 * the right) and/or `y` for the default vertical lift (defaults to 24). */
export default function Reveal({ as: Tag = "div", delay = 0, x = 0, y, className = "", children, ...rest }) {
  const ref = useScrollReveal({ delay, x, y: y === undefined ? (x ? 0 : 24) : y });
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
