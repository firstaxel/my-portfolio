"use client";

import Image from "next/image";
import { useRef } from "react";

import { usePortfolioContent } from "@/components/providers/PortfolioContentProvider";
import AnimatedHeading from "@/components/ui/AnimateHeading";
import ScrollWordReveal from "@/components/ui/ScrollWordReveal";
import { gsap, useGSAP } from "@/lib/gsap";

const TechStack = () => {
  const { settings } = usePortfolioContent();
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const headingWords = [
    { t: "MY" },
    { t: "TECH" },
    { t: "stack", serif: true },
  ];
  const descriptionText = settings.techStack.description;
  const stackSections = settings.techStack.categories;

  useGSAP(
    () => {
      sectionRefs.current.forEach((section, index) => {
        if (!section) return;
        const items = section.querySelectorAll(".tech-item");
        const title = titleRefs.current[index];

        gsap.fromTo(
          title,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
              end: "top 70%",
              scrub: true,
            },
          }
        );
        gsap.fromTo(
          items,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
              end: "top 70%",
              scrub: true,
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches ||
        !window.matchMedia("(hover: hover)").matches)
    )
      return;
    const img = e.currentTarget.querySelector("img");
    if (!img) return;
    gsap.to(img, {
      rotation: 360,
      scale: 1.1,
      duration: 0.6,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches ||
        !window.matchMedia("(hover: hover)").matches)
    )
      return;
    const img = e.currentTarget.querySelector("img");
    if (!img) return;
    gsap.to(img, {
      rotation: 0,
      scale: 1,
      duration: 0.5,
      ease: "power2.inOut",
    });
  };

  return (
    <section
      ref={containerRef}
      id="TechStack"
      className="bg-ink text-light overflow-hidden rounded-b-4xl pt-24 pb-16 md:pt-32 md:pb-20"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-12 lg:px-16">
        <div className="mb-14 hidden md:block">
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

        <div className="mb-10 md:hidden">
          <AnimatedHeading
            words={[{ t: "MY" }, { t: "stack", serif: true }]}
            className="mb-4 text-[clamp(2.5rem,7vw,6.5rem)] tracking-tight"
          />
        </div>

        <div className="space-y-24">
          {stackSections.map((stack, index) => (
            <div
              key={stack.title}
              ref={(el) => {
                sectionRefs.current[index] = el;
              }}
              className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between"
            >
              <h3
                ref={(el) => {
                  titleRefs.current[index] = el;
                }}
                className="text-accent-light font-display text-3xl font-bold tracking-tight uppercase sm:text-3xl md:w-1/3 md:text-4xl lg:text-5xl"
              >
                {stack.title}
              </h3>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:w-2/3 md:grid-cols-4">
                {stack.technologies.map((tech, i) => (
                  <div
                    key={i}
                    className="tech-item hover:bg-elevated-dark/40 flex cursor-pointer items-center gap-3 rounded-lg p-3 transition-all duration-300"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="relative flex h-10 w-10 items-center justify-center">
                      <Image
                        src={tech.icon}
                        alt={tech.name}
                        width={40}
                        height={40}
                        unoptimized
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <p className="text-cream font-mono text-sm font-bold sm:text-base">
                      {tech.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
