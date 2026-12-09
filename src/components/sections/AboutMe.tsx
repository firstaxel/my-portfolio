"use client";

import React, { useRef } from "react";

import FlowField from "@/components/canvas/FlowField";
import { usePortfolioContent } from "@/components/providers/PortfolioContentProvider";
import AnimatedHeading from "@/components/ui/AnimateHeading";
import ScrollWordReveal from "@/components/ui/ScrollWordReveal";
import { gsap, useGSAP } from "@/lib/gsap";

const About = () => {
  const { settings } = usePortfolioContent();
  const headingWords = [{ t: "WHO" }, { t: "am", serif: true }, { t: "i?" }];
  const descriptionText = settings.about.summary;
  const aboutParagraphs = settings.about.paragraphs;

  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".about-image-wrapper",
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          force3D: true,
          scrollTrigger: {
            trigger: ".about-image-wrapper",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
      gsap.fromTo(
        ".about-label",
        { opacity: 0, letterSpacing: "0.45em" },
        {
          opacity: 1,
          letterSpacing: "0.3em",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-label",
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <div className="bg-cream">
      <section
        ref={sectionRef}
        id="about"
        className="bg-ink text-light min-h-screen overflow-hidden rounded-t-4xl py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-12 lg:px-16">
          <div className="mb-10 md:mb-20">
            <AnimatedHeading
              words={headingWords}
              className="mb-4 text-[clamp(2.5rem,7vw,6.5rem)] tracking-tight"
            />
            <ScrollWordReveal
              text={descriptionText}
              offset={["start 0.95", "end 0.7"]}
              className="text-gray-soft font-sans text-base leading-relaxed sm:text-lg md:text-xl"
            />
          </div>

          <div className="grid grid-cols-12 items-center gap-6 pb-6 md:gap-8 md:pb-10">
            <div className="col-span-12 flex items-center justify-center md:col-span-5 lg:col-span-5">
              <div className="about-image-wrapper group bg-elevated-dark border-border-subtler relative h-[360px] w-full max-w-[350px] overflow-hidden rounded-2xl border shadow-2xl [will-change:transform,opacity] md:h-[480px] md:max-w-[380px]">
                <FlowField />
              </div>
            </div>

            <div className="col-span-12 flex flex-col justify-center space-y-8 md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7">
              <span className="about-label text-warm inline-block text-center text-sm font-medium tracking-[0.3em] uppercase sm:text-base md:text-left md:text-base">
                (About Me)
              </span>
              <div className="space-y-6">
                {aboutParagraphs.map((p, i) => (
                  <ScrollWordReveal
                    key={i}
                    text={p}
                    offset={["start 0.92", "end 0.65"]}
                    className="font-sans text-base leading-relaxed sm:text-lg md:text-lg"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
