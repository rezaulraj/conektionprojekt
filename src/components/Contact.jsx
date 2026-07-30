import React, { useState } from "react";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiCheckCircle,
  FiSend,
} from "react-icons/fi";
import { C } from "../lib/theme";
import { SERVICES } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const INFO = [
  {
    icon: FiMapPin,
    label: "Office",
    value: "Ul. Hrvoja Macanovića 44A, 10000, Zagreb, Croatia",
  },
  { icon: FiMail, label: "Email", value: "hello@conektionprojekt.com" },
  {
    icon: FiClock,
    label: "Working Hours",
    value: "Sun \u2013 Thu, 9:00 AM \u2013 6:00 PM",
  },
];

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}) {
  return (
    <div>
      <label className="text-[12.5px] font-semibold" style={{ color: C.slate }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="mt-1.5 w-full px-4 py-3 rounded-xl text-[14px] bg-white outline-none"
        style={{ border: `1px solid ${C.bgLine}`, color: C.ink }}
      />
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    requirement: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="py-24 lg:py-32"
      style={{ background: "white" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16">
        <div>
          <SectionHeading
            eyebrow="GET IN TOUCH"
            title="Contact Us"
            sub="Tell us what you need, and a dedicated consultant will respond within one business day."
          />
          <Reveal delay={100} className="mt-9 flex flex-col gap-4">
            {INFO.map((it) => (
              <div
                key={it.label}
                className="flex items-start gap-4 p-4 rounded-xl"
                style={{ background: C.bg, border: `1px solid ${C.bgLine}` }}
              >
                <span
                  className="w-10 h-10 rounded-lg grid place-items-center shrink-0"
                  style={{ background: "rgba(27,155,226,0.12)" }}
                >
                  <it.icon style={{ color: C.blueDeep }} />
                </span>
                <div>
                  <div
                    className="text-[12px] font-semibold"
                    style={{ color: C.slateLight }}
                  >
                    {it.label}
                  </div>
                  <div
                    className="text-[14.5px] font-semibold"
                    style={{ color: C.ink }}
                  >
                    {it.value}
                  </div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={120}>
          <form
            onSubmit={submit}
            className="p-7 sm:p-9 rounded-3xl"
            style={{ background: C.bg, border: `1px solid ${C.bgLine}` }}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label="Name"
                value={form.name}
                onChange={update("name")}
                placeholder="Your full name"
                required
              />
              <Field
                label="Company"
                value={form.company}
                onChange={update("company")}
                placeholder="Company name"
              />
              <Field
                label="Email"
                type="email"
                value={form.email}
                onChange={update("email")}
                placeholder="you@company.com"
                required
              />
              <Field
                label="Phone"
                value={form.phone}
                onChange={update("phone")}
                placeholder="+880 ..."
              />
            </div>
            <div className="mt-4">
              <label
                className="text-[12.5px] font-semibold"
                style={{ color: C.slate }}
              >
                Hiring Requirement
              </label>
              <select
                value={form.requirement}
                onChange={update("requirement")}
                className="mt-1.5 w-full px-4 py-3 rounded-xl text-[14px] bg-white outline-none"
                style={{ border: `1px solid ${C.bgLine}`, color: C.ink }}
              >
                <option value="">Select a service</option>
                {SERVICES.map((s) => (
                  <option key={s.title} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-4">
              <label
                className="text-[12.5px] font-semibold"
                style={{ color: C.slate }}
              >
                Message
              </label>
              <textarea
                value={form.message}
                onChange={update("message")}
                rows={4}
                placeholder="Tell us about your hiring needs"
                className="mt-1.5 w-full px-4 py-3 rounded-xl text-[14px] bg-white outline-none resize-none"
                style={{ border: `1px solid ${C.bgLine}`, color: C.ink }}
              />
            </div>
            <button
              type="submit"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-[14.5px] text-white transition-transform hover:-translate-y-0.5"
              style={{
                background: sent
                  ? C.green
                  : `linear-gradient(100deg, ${C.blue}, ${C.blueDeep})`,
              }}
            >
              {sent ? (
                <>
                  <FiCheckCircle /> Message Sent
                </>
              ) : (
                <>
                  <FiSend /> Submit
                </>
              )}
            </button>
          </form>
        </Reveal>
      </div>
      <Reveal
        delay={180}
        className="mt-6 rounded-2xl overflow-hidden h-56 max-w-6xl mx-auto"
        style={{ border: `1px solid ${C.bgLine}` }}
      >
        <iframe
          title="Office location map"
          className="w-full h-full grayscale-[20%]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://maps.google.com/maps?q=Ul.%20Hrvoja%20Macanovi%C4%87a%2044A,%2010000,%20Zagreb,%20Croatia&t=&z=15&ie=UTF8&iwloc=&output=embed"
        />
      </Reveal>
    </section>
  );
}
