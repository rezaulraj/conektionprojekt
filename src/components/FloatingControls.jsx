import React, { useEffect, useState } from "react";
import { FiArrowUp, FiMail } from "react-icons/fi";
import { C } from "../lib/theme";

export default function FloatingControls() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {show && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="w-11 h-11 rounded-full grid place-items-center text-white shadow-lg transition-transform hover:-translate-y-0.5"
          style={{ background: C.ink2 }}
        >
          <FiArrowUp />
        </button>
      )}
      <a
        href="#contact"
        aria-label="Contact us"
        className="inline-flex items-center gap-2 pl-4 pr-5 py-3.5 rounded-full text-white font-semibold text-[13.5px] shadow-xl transition-transform hover:-translate-y-0.5"
        style={{ background: `linear-gradient(100deg, ${C.blue}, ${C.green})` }}
      >
        <FiMail /> Contact Us
      </a>
    </div>
  );
}
