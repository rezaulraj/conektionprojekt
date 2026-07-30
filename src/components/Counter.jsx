import React from "react";
import { useCountUp } from "../hooks/useCountUp";

export default function Counter({ value, suffix = "", compact = false }) {
  const [ref, n] = useCountUp(value);
  return (
    <span ref={ref}>
      {compact ? `${(n / 1000).toFixed(1)}K` : n.toLocaleString()}
      {suffix}
    </span>
  );
}
