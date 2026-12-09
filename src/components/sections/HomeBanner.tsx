"use client";

import dynamic from "next/dynamic";
import React, { useCallback, useEffect, useRef, useState } from "react";

import { usePortfolioContent } from "@/components/providers/PortfolioContentProvider";
import AnimatedButton from "@/components/ui/AnimatedButton";
import Magnetic from "@/components/ui/Magnetic";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

const AmbientGeometry = dynamic(
  () => import("@/components/canvas/AmbientGeometry"),
  {
    ssr: false,
  }
);

const RoleTicker = () => {
  const { settings } = usePortfolioContent();
  const roles = settings.roles.length
    ? settings.roles
    : ["Full Stack Developer"];
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const interval = setInterval(() => {
      const wrapper = containerRef.current;
      if (!wrapper) return;
      const currentWord = wrapper.querySelector(".ticker-word-current");
      const nextWord = wrapper.querySelector(".ticker-word-next");
      if (currentWord && nextWord) {
        gsap.set(nextWord, { yPercent: 100 });
        gsap.to(currentWord, {
          yPercent: -100,
          duration: 0.4,
          ease: EASE.outCubic,
        });
        gsap.to(nextWord, {
          yPercent: 0,
          duration: 0.4,
          ease: EASE.outCubic,
          onComplete: () => {
            setCurrentIdx((prev) => (prev + 1) % roles.length);
            gsap.set(currentWord, { yPercent: 0 });
          },
        });
      }
    }, 2600);
    return () => clearInterval(interval);
  }, [roles.length, reduced]);

  const nextIdx = (currentIdx + 1) % roles.length;
  return (
    <div className="mb-6 flex h-6 items-center justify-center overflow-hidden select-none sm:mb-8">
      <div
        ref={containerRef}
        className="text-accent relative h-6 w-80 text-center font-mono text-sm tracking-widest uppercase"
      >
        <div className="ticker-word-current absolute inset-0 flex items-center justify-center">
          {roles[currentIdx]}
        </div>
        <div className="ticker-word-next absolute inset-0 flex translate-y-full items-center justify-center">
          {roles[nextIdx]}
        </div>
      </div>
    </div>
  );
};

const StampBadge = ({ onClick }: { onClick: () => void }) => (
  <Magnetic strength={0.35}>
    <button
      type="button"
      onClick={onClick}
      aria-label="Scroll to contact section"
      className="group relative grid h-22 w-22 place-items-center rounded-full select-none sm:h-24 sm:w-24 md:h-28 md:w-28 xl:h-36 xl:w-36"
    >
      <svg
        viewBox="0 0 200 200"
        className="stamp-disc absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <path
            id="stamp-circle"
            d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
          />
        </defs>
        <text
          className="fill-charcoal font-mono uppercase"
          style={{ fontSize: "15.5px", letterSpacing: "0.305em" }}
        >
          <textPath href="#stamp-circle">
            AVAILABLE FOR WORK • LET&apos;S BUILD •
          </textPath>
        </text>
      </svg>
      <span className="bg-accent grid h-10 w-10 place-items-center rounded-full text-white transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-45 sm:h-11 sm:w-11 md:h-12 md:w-12 xl:h-14 xl:w-14">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 7l10 10M17 7v10H7" />
        </svg>
      </span>
    </button>
  </Magnetic>
);

const HomeBanner = () => {
  const { settings } = usePortfolioContent();
  const nameRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const innerContentRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const splitsRef = useRef<SplitText[]>([]);
  const hasPlayedRef = useRef(false);
  const reduced = useReducedMotion();

  const playIntro = useCallback(() => {
    if (reduced || !nameRef.current || hasPlayedRef.current) return;
    hasPlayedRef.current = true;

    const lines =
      nameRef.current.querySelectorAll<HTMLElement>("[data-hero-line]");
    const chars: HTMLElement[] = [];
    splitsRef.current.forEach((s) => s.revert());
    splitsRef.current = [];
    lines.forEach((line) => {
      const split = SplitText.create(line, {
        type: "chars",
        charsClass: "hero-char",
      });
      splitsRef.current.push(split);
      chars.push(...(split.chars as HTMLElement[]));
    });

    gsap.set(chars, {
      yPercent: 125,
      rotateX: -70,
      opacity: 0,
      transformPerspective: 900,
      transformOrigin: "50% 100%",
    });
    gsap.set([paragraphRef.current, tickerRef.current], { y: 34, opacity: 0 });
    gsap.set(buttonsRef.current?.children ?? [], {
      y: 26,
      opacity: 0,
      scale: 0.96,
    });
    gsap.set(stampRef.current, { scale: 0, rotate: -30, opacity: 0 });

    const tl = gsap.timeline({
      defaults: { ease: EASE.outQuart },
      delay: 0.05,
    });
    tl.to(chars, {
      yPercent: 0,
      rotateX: 0,
      opacity: 1,
      duration: 1,
      stagger: { each: 0.026, from: "start" },
    })
      .to(
        paragraphRef.current,
        { y: 0, opacity: 1, duration: 0.75, ease: EASE.outCubic },
        "-=0.55"
      )
      .to(
        tickerRef.current,
        { y: 0, opacity: 1, duration: 0.6, ease: EASE.outCubic },
        "-=0.5"
      )
      .to(
        buttonsRef.current?.children ?? [],
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "back.out(1.6)",
        },
        "-=0.45"
      )
      .to(
        stampRef.current,
        {
          scale: 1,
          rotate: 0,
          opacity: 1,
          duration: 0.9,
          ease: "elastic.out(1, 0.55)",
        },
        "-=0.6"
      );

    const enterHandler = () => {
      gsap.to(chars, {
        keyframes: [
          { yPercent: -9, duration: 0.22 },
          { yPercent: 0, duration: 0.5 },
        ],
        ease: EASE.outQuad,
        stagger: { each: 0.016, from: "center" },
        overwrite: "auto",
      });
    };
    nameRef.current.addEventListener("mouseenter", enterHandler);
    return () =>
      nameRef.current?.removeEventListener("mouseenter", enterHandler);
  }, [reduced]);

  useEffect(() => {
    if (reduced || !nameRef.current) {
      if (reduced) {
        gsap.set([paragraphRef.current, tickerRef.current], {
          clearProps: "all",
        });
      }
      return;
    }
    if (typeof window !== "undefined" && window.__preloaderDone === true) {
      const cleanup = playIntro();
      return cleanup;
    }

    const lines =
      nameRef.current.querySelectorAll<HTMLElement>("[data-hero-line]");
    const chars: HTMLElement[] = [];
    splitsRef.current.forEach((s) => s.revert());
    splitsRef.current = [];
    lines.forEach((line) => {
      const split = SplitText.create(line, {
        type: "chars",
        charsClass: "hero-char",
      });
      splitsRef.current.push(split);
      chars.push(...(split.chars as HTMLElement[]));
    });

    gsap.set(chars, {
      yPercent: 125,
      rotateX: -70,
      opacity: 0,
      transformPerspective: 900,
      transformOrigin: "50% 100%",
    });
    gsap.set([paragraphRef.current, tickerRef.current], { y: 34, opacity: 0 });
    gsap.set(buttonsRef.current?.children ?? [], {
      y: 26,
      opacity: 0,
      scale: 0.96,
    });
    gsap.set(stampRef.current, { scale: 0, rotate: -30, opacity: 0 });
  }, [reduced, playIntro]);

  useEffect(() => {
    const handlePreloaderComplete = () => {
      playIntro();
    };
    window.addEventListener("preloaderComplete", handlePreloaderComplete);
    return () =>
      window.removeEventListener("preloaderComplete", handlePreloaderComplete);
  }, [playIntro]);

  useEffect(() => {
    if (reduced) return;
    const handleMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current || !sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      spotlightRef.current.style.setProperty(
        "--x",
        `${e.clientX - rect.left}px`
      );
      spotlightRef.current.style.setProperty(
        "--y",
        `${e.clientY - rect.top}px`
      );
      gsap.to(spotlightRef.current, {
        opacity: 1,
        duration: 0.5,
        overwrite: "auto",
      });
    };
    const handleMouseLeave = () => {
      gsap.to(spotlightRef.current, {
        opacity: 0,
        duration: 0.8,
        overwrite: "auto",
      });
    };
    const section = sectionRef.current;
    if (section) {
      section.addEventListener("mousemove", handleMouseMove);
      section.addEventListener("mouseleave", handleMouseLeave);
    }
    return () => {
      if (section) {
        section.removeEventListener("mousemove", handleMouseMove);
        section.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [reduced]);

  useGSAP(
    () => {
      if (reduced || !sectionRef.current || !innerContentRef.current) return;
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        animation: gsap.to(innerContentRef.current, {
          y: "-15vh",
          ease: "none",
        }),
      });
      return () => trigger.kill();
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  const handleScroll = (id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    if ((window as any).__lenis) {
      (window as any).__lenis.scrollTo(section, { offset: 0, duration: 1.2 });
    } else {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="bg-cream relative flex min-h-[100dvh] items-center overflow-hidden px-4 pt-20 pb-8 sm:px-8 sm:pt-24 md:min-h-screen md:px-12 md:pt-20 md:pb-0 lg:px-16"
    >
      <AmbientGeometry />

      {!reduced && (
        <div
          ref={spotlightRef}
          className="pointer-events-none absolute inset-0 z-[1] opacity-0"
          style={{
            background:
              "radial-gradient(400px circle at var(--x, 0px) var(--y, 0px), rgba(196, 93, 62, 0.07), transparent 85%)",
            willChange: "opacity",
          }}
        />
      )}

      <div
        ref={innerContentRef}
        className="relative z-10 mx-auto w-full max-w-7xl"
      >
        <div className="relative text-center">
          <h1
            ref={nameRef}
            aria-label={settings.name}
            className="mb-4 cursor-default leading-none select-none sm:mb-6 md:mb-4"
          >
            <span aria-hidden="true" className="block">
              <span
                data-hero-line
                className="font-display text-hero block font-black tracking-tight whitespace-nowrap uppercase"
              >
                {settings.firstName || "OLASUBOMI"}
              </span>
              <span
                data-hero-line
                className="serif-accent text-hero-sm block leading-[0.85] whitespace-nowrap md:ml-[5vw] lg:ml-[6vw]"
              >
                {settings.lastName?.toLowerCase() || "olubisi"}
              </span>
            </span>
          </h1>

          <div
            ref={stampRef}
            className="absolute -top-12 -right-1 hidden opacity-0 sm:-top-14 sm:right-0 sm:block md:-top-16 md:-right-2 lg:-top-18 lg:right-0 xl:-top-16 xl:right-4"
          >
            <StampBadge onClick={() => handleScroll("contact")} />
          </div>
        </div>

        <div className="flex w-full items-center justify-center px-4 py-1 sm:px-6 md:py-3">
          <div className="mx-auto w-full max-w-xl text-center">
            <p
              ref={paragraphRef}
              className="text-warm mx-auto mb-6 text-center font-sans text-sm leading-relaxed sm:mb-8 sm:text-base md:mb-10 md:text-xl"
            >
              Open to job opportunities worldwide. Passionate about building
              polished, intuitive, and thoughtful digital experiences that leave
              a mark.
            </p>

            <div ref={tickerRef} className="flex w-full justify-center">
              <RoleTicker />
            </div>

            <div
              ref={buttonsRef}
              className="mx-auto flex w-full max-w-full flex-row flex-wrap items-center justify-center gap-2.5 px-2 sm:gap-4"
            >
              <AnimatedButton
                onClick={() => handleScroll("projects")}
                topText="PROJECTS"
                bottomText="VIEW WORK →"
                variant="primary"
              />
              <AnimatedButton
                onClick={() => handleScroll("contact")}
                topText="CONTACT"
                bottomText="GET IN TOUCH →"
                variant="light"
              />
              <AnimatedButton
                onClick={() => window.open("/01_aitezaz_resume.pdf", "_blank")}
                topText="RESUME"
                bottomText="DOWNLOAD →"
                variant="outline"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeBanner;
