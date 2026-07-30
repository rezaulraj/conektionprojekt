import React from "react";
import { C } from "./lib/theme";

import Nav from "./components/Nav";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import About from "./components/About";
import Services from "./components/Services";
import Industries from "./components/Industries";
import GlobalTalent from "./components/GlobalTalent";
import Process from "./components/Process";
import WhyUs from "./components/WhyUs";
import Metrics from "./components/Metrics";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingControls from "./components/FloatingControls";
import SmoothScroll from "./components/SmoothScroll";

export default function App() {
  return (
    <div className="cp-root" style={{ background: C.bg }}>
      <SmoothScroll />
      <Nav />
      <Hero />
      <TrustedBy />
      <About />
      <Services />
      <Industries />
      <GlobalTalent />
      <Process />
      <WhyUs />
      <Metrics />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Contact />
      <Footer />
      <FloatingControls />
    </div>
  );
}
