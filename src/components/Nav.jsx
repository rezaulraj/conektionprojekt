import React, { useEffect, useState } from "react";
import { FiMenu, FiX, FiArrowRight } from "react-icons/fi";
import { C } from "../lib/theme";
import { NAV_LINKS } from "../data/content";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight);
      setProgress(Math.max(0, Math.min(1, p)) * 100);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Nav sits over a dark hero photo at the top, then switches to a warm
  // cream glass panel with dark text once the page scrolls past it.
  const textColor = scrolled ? C.ink : "white";
  const linkColor = scrolled ? C.slate : "rgba(255,255,255,0.75)";

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(247,239,212,1)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? `1px solid ${C.bgLine}` : "1px solid transparent",
        boxShadow: scrolled ? "0 8px 24px -16px rgba(8,25,43,0.25)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
        <a href="#home" className="flex items-center gap-2.5 shrink-0">
         <img src="/logo.png" alt="" className="h-14 w-auto"/>
        </a>

        <nav className="hidden xl:flex items-center gap-7">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[14px] font-medium tracking-wide transition-colors duration-500 hover:opacity-80"
              style={{ color: linkColor }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden xl:block">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13.5px] font-semibold text-white transition-transform hover:-translate-y-0.5"
            style={{ background: `linear-gradient(100deg, ${C.blue}, ${C.blueDeep})`, boxShadow: "0 8px 24px -8px rgba(27,155,226,0.6)" }}
          >
            Hire Talent <FiArrowRight />
          </a>
        </div>

        <button className="xl:hidden text-2xl transition-colors duration-500" style={{ color: textColor }} onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <div className="xl:hidden px-6 pb-6" style={{ background: "rgba(247,239,212,0.98)" }}>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2.5 text-sm font-medium border-b" style={{ color: C.slate, borderColor: C.bgLine }}>
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-4 text-center py-3 rounded-full text-sm font-semibold text-white" style={{ background: C.blue }}>
              Hire Talent
            </a>
          </div>
        </div>
      )}

      <div className="h-[2px] w-full" style={{ background: scrolled ? C.bgLine : "rgba(255,255,255,0.12)" }}>
        <div className="h-full" style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${C.blue}, ${C.green})`, transition: "width 120ms linear" }} />
      </div>
    </header>
  );
}
