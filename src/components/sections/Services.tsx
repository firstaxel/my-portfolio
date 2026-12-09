"use client";

import { useEffect, useRef } from "react";

import { usePortfolioContent } from "@/components/providers/PortfolioContentProvider";
import AnimatedHeading from "@/components/ui/AnimateHeading";
import ScrollWordReveal from "@/components/ui/ScrollWordReveal";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const Services = () => {
  const { settings } = usePortfolioContent();
  const sectionRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.innerWidth < 768) return;
    const ctx = gsap.context(() => {
      const allSections = servicesRef.current.filter(Boolean);
      const pinOffset = 50;
      allSections.forEach((section, index) => {
        ScrollTrigger.create({
          trigger: section,
          start: `top ${pinOffset + index * 100}px`,
          endTrigger: allSections[allSections.length - 1],
          end: "bottom bottom",
          pin: true,
          pinSpacing: false,
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const headingWords = [{ t: "WHAT" }, { t: "i", serif: true }, { t: "DO" }];
  const descriptionText = settings.services.description;
  const services = settings.services.items;

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-ink text-light min-h-screen overflow-hidden px-6 pt-24 pb-16 sm:px-8 md:px-12 md:pt-32 md:pb-20 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 md:mb-20">
          <AnimatedHeading
            words={headingWords}
            className="mb-4 text-[clamp(2.5rem,7vw,6.5rem)] tracking-tight"
          />

          <div className="grid gap-4 md:grid-cols-12 md:gap-8">
            <div className="flex flex-col gap-3 md:col-span-7 md:col-start-6 md:flex-row md:gap-10">
              <span className="text-accent-light text-sm font-bold tracking-[0.2em] whitespace-nowrap uppercase md:text-base">
                (Services)
              </span>

              <ScrollWordReveal
                text={descriptionText}
                offset={["start 0.95", "end 0.65"]}
                className="text-gray-soft max-w-2xl font-sans text-base leading-relaxed sm:text-lg md:text-xl"
              />
            </div>
          </div>
        </div>

        <div className="relative pb-8 md:pb-24">
          {services.map((service, index) => (
            <div
              key={service.title}
              ref={(el) => {
                servicesRef.current[index] = el;
              }}
              className="bg-ink pb-12 md:pb-20"
              style={{ zIndex: index + 1 }}
            >
              <div className="border-border-subtle grid items-center gap-4 border-t py-4 md:grid-cols-12 md:py-8">
                <h3
                  className="font-display text-light text-2xl leading-none font-bold sm:text-2xl md:col-span-9 md:col-start-2 md:text-4xl lg:text-5xl"
                  style={{ transform: "translateY(-0.1em)" }}
                >
                  {service.title}
                </h3>
              </div>

              <div className="grid gap-4 pt-4 md:grid-cols-12 md:gap-8 md:pt-6">
                <div className="space-y-4 md:col-span-7 md:col-start-6 md:space-y-6">
                  <ScrollWordReveal
                    text={service.description}
                    offset={["start 0.95", "end 0.7"]}
                    className="text-gray-soft font-sans text-base leading-relaxed sm:text-base md:text-lg"
                  />

                  <div className="divide-border-subtle divide-y">
                    {service.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 py-3 md:gap-4"
                      >
                        <span className="text-accent-light font-mono text-xs font-bold md:text-sm">
                          0{i + 1}
                        </span>
                        <span className="text-light font-sans text-base font-bold sm:text-base md:text-lg">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
