import React from "react";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaXTwitter,
  FaInstagram,
} from "react-icons/fa6";
import { C } from "../lib/theme";

const COLUMNS = [
  {
    title: "Quick Links",
    items: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Services",
    items: [
      { label: "Executive Search", href: "#services" },
      { label: "Bulk Hiring", href: "#services" },
      { label: "Visa Documentation", href: "#services" },
      { label: "HR Consulting", href: "#services" },
    ],
  },
  {
    title: "Industries",
    items: [
      { label: "Healthcare", href: "#industries" },
      { label: "Construction", href: "#industries" },
      { label: "Manufacturing", href: "#industries" },
      { label: "Logistics", href: "#industries" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "FAQ", href: "#faq" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Global Talent", href: "#global-talent" },
      { label: "Process", href: "#process" },
    ],
  },
];

const SOCIALS = [FaLinkedinIn, FaFacebookF, FaXTwitter, FaInstagram];
const LOCATIONS = [
  {
    label: "Ul. Hrvoja Macanovića 44A, 10000, Zagreb, Croatia",
    href: "https://www.google.com/maps/search/?api=1&query=Ul.+Hrvoja+Macanovi%C4%87a+44A%2C+10000+Zagreb%2C+Croatia",
  },
];

export default function Footer() {
  return (
    <footer style={{ background: C.ink }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid sm:grid-cols-2 lg:grid-cols-6 gap-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="relative w-9 h-9 grid place-items-center">
              <span
                className="absolute inset-0 rounded-full"
                style={{
                  background: `conic-gradient(from 200deg, ${C.blue}, ${C.green}, ${C.blue})`,
                }}
              />
              <span
                className="absolute inset-[3px] rounded-full"
                style={{ background: C.ink }}
              />
              <span className="relative w-2 h-2 rounded-full bg-white" />
            </span>
            <span className="text-[18px] font-semibold text-white">
              Conektion<span style={{ color: C.blue }}>Projekt</span>
            </span>
          </div>
          <p
            className="mt-4 text-[13.5px] leading-relaxed max-w-xs"
            style={{ color: C.slateLight }}
          >
            Global executive search and workforce solutions, connecting skilled
            professionals with forward-thinking companies since day one.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map((S, i) => (
              <a
                key={i}
                href="#"
                aria-label="social link"
                className="w-9 h-9 rounded-full grid place-items-center text-white/80 transition-colors hover:text-white"
                style={{ background: "rgba(255,255,255,0.06)" }}
              >
                <S className="text-[13px]" />
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map((c) => (
          <div key={c.title}>
            <h4 className="text-[13px] font-semibold text-white tracking-wide">
              {c.title}
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5">
              {c.items.map((it) => (
                <li key={it.label}>
                  <a
                    href={it.href}
                    className="text-[13.5px] transition-colors hover:text-white"
                    style={{ color: C.slateLight }}
                  >
                    {it.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="text-[13px] font-semibold text-white tracking-wide">
            Locations
          </h4>
          <ul className="mt-4 flex gap-2.5">
            {LOCATIONS.map((loc) => (
              <li key={loc.label}>
                <a
                  href={loc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13.5px] transition-colors hover:text-white"
                  style={{ color: C.slateLight }}
                >
                  {loc.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className="border-t"
        style={{ borderColor: "rgba(255,255,255,0.08)" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12.5px]" style={{ color: C.slateLight }}>
            &copy; {new Date().getFullYear()} ConektionProjekt. All rights
            reserved.
          </p>
          <p className="text-[12.5px]" style={{ color: C.slateLight }}>
            Designed for global workforce partnership.
          </p>
        </div>
      </div>
    </footer>
  );
}
