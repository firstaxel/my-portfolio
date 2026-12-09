/**
 * @license
 * Copyright (c) 2026 Olasubomi Olubisi. All rights reserved.
 * Licensed under the MIT License. See LICENSE in the project root for license information.
 * Project: Portfolio
 * Author: Olasubomi Olubisi (firstaxel)
 * Website: https://olasubomi.is-a.dev
 */

"use client";

import { useEffect, useRef } from "react";

import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import HomeBanner from "@/components/sections/HomeBanner";
import MarqueeStrip from "@/components/sections/MarqueeStrip";
import Projects from "@/components/sections/Projects";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import CurvedSectionDivider from "@/components/ui/CurvedSectionDivider";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollToSection } from "@/lib/navigation";
export default function HomePageClient() {
  const homeRef = useRef<HTMLDivElement>(null);
  const reuniteRef = useRef<HTMLDivElement>(null);
  const techStackRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const home = homeRef.current;
    const reunite = reuniteRef.current;
    const techStack = techStackRef.current;
    const projects = document.querySelector("section");
    if (!home || !reunite || !techStack || !projects) return;

    const ctx = gsap.context(() => {
      gsap.set(reunite, {
        zIndex: 2,
      });
      gsap.set(home, {
        zIndex: 1,
        y: 0,
        opacity: 1,
        pointerEvents: "auto",
      });

      const updatePointerEvents = (self: ScrollTrigger) => {
        if (self.progress >= 0.85) {
          home.style.pointerEvents = "none";
        } else {
          home.style.pointerEvents = "auto";
        }
      };

      gsap
        .timeline({
          scrollTrigger: {
            trigger: reunite,
            start: "top bottom",
            end: "top 10%",
            scrub: 1.2,
            onUpdate: updatePointerEvents,
            onLeave: () => {
              home.style.pointerEvents = "none";
            },
            onEnterBack: () => {
              home.style.pointerEvents = "auto";
            },
            onRefresh: updatePointerEvents,
          },
        })
        .to(home, {
          opacity: 0,
          y: 50,
          scale: 0.95,
          ease: "power2.out",
        });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }

    try {
      const target = sessionStorage.getItem("nav_target_section");
      if (target) {
        sessionStorage.removeItem("nav_target_section");
        const timer = setTimeout(() => {
          scrollToSection(target);
        }, 350);
        return () => clearTimeout(timer);
      }
    } catch {}
  }, []);
  return (
    <>
      <Navbar />
      <main className="relative">
        <section
          ref={homeRef}
          className="sticky top-0 left-0 min-h-[100dvh] w-full md:h-screen"
        >
          <HomeBanner />
        </section>
        <div id="about-section-wrapper" className="relative bg-black">
          <div
            ref={reuniteRef}
            className="bg-ink relative z-10 min-h-screen overflow-hidden"
          >
            <About techStackRef={techStackRef} />
          </div>
        </div>
        <section className="bg-cream relative z-20">
          <Projects />
        </section>
        <MarqueeStrip />
        <CurvedSectionDivider curveColor="#E8E4DE" bottomColor="#0F0E0C" />
        <div className="bg-ink relative z-25 overflow-hidden">
          <Contact />
          <Footer />
        </div>
      </main>
    </>
  );
}
