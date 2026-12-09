"use client";

import { Link } from "next-transition-router";
import Image from "next/image";
import { useRef } from "react";
import { FaArrowUp, FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import { usePortfolioContent } from "@/components/providers/PortfolioContentProvider";
import AnimatedButton from "@/components/ui/AnimatedButton";
import AnimatedHeading from "@/components/ui/AnimateHeading";
import ScrollWordReveal from "@/components/ui/ScrollWordReveal";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import type { Project } from "@/lib/projects";

export default function ProjectDetails({ project }: { project: Project }) {
  const { projects, settings } = usePortfolioContent();
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const index = projects.findIndex((item) => item.slug === project.slug);
  const prev =
    index >= 0
      ? projects[(index - 1 + projects.length) % projects.length]
      : undefined;
  const next = index >= 0 ? projects[(index + 1) % projects.length] : undefined;

  useGSAP(
    () => {
      if (!titleRef.current) return;

      const split = SplitText.create(
        titleRef.current.querySelector(".pd-title-text"),
        {
          type: "lines",
          mask: "lines",
        }
      );
      gsap.fromTo(
        split.lines,
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 1,
          ease: EASE.outQuart,
          stagger: 0.08,
          delay: 0.15,
        }
      );

      gsap.fromTo(
        ".pd-meta-item",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: EASE.outCubic,
          stagger: 0.07,
          delay: 0.4,
        }
      );

      gsap.utils.toArray<HTMLElement>(".pd-figure-parallax").forEach((wrap) => {
        const inner = wrap.querySelector(".pd-figure-inner");
        if (!inner) return;
        gsap.fromTo(
          inner,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      return () => split.revert();
    },
    { scope: rootRef, dependencies: [project.slug] }
  );

  const scrollToTop = () => {
    const lenis = window.__lenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={rootRef}
      className="relative min-h-screen bg-[#080807] px-6 py-12 text-white sm:px-8 md:px-12 md:py-20 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <div>
          <Link
            href="/"
            className="text-muted group mb-10 inline-flex items-center gap-2.5 transition-all duration-300 hover:text-white md:mb-14"
          >
            <span className="transform text-base transition-transform duration-300 group-hover:-translate-x-1 md:text-xl">
              ←
            </span>
            <span className="font-mono text-xs tracking-widest uppercase md:text-sm">
              Back to Projects
            </span>
          </Link>
        </div>

        {/* ---------- Hero ---------- */}
        <header className="mb-16 md:mb-24">
          <h1
            ref={titleRef}
            aria-label={project.title}
            className="font-display mb-10 text-[clamp(2.4rem,6.5vw,5.5rem)] leading-[1.02] font-black tracking-tight uppercase"
          >
            <span aria-hidden="true" className="pd-title-text block">
              {project.title}
            </span>
          </h1>

          <div className="grid grid-cols-2 items-start gap-6 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
            <div className="pd-meta-item">
              <p className="text-warm mb-1.5 font-mono text-[11px] tracking-widest uppercase">
                Role
              </p>
              <p className="text-sm font-medium md:text-base">{project.role}</p>
            </div>
            <div className="pd-meta-item">
              <p className="text-warm mb-1.5 font-mono text-[11px] tracking-widest uppercase">
                Type
              </p>
              <p className="text-sm font-medium md:text-base">{project.type}</p>
            </div>
            <div className="pd-meta-item col-span-2 flex flex-wrap items-start gap-2.5 sm:col-span-1 sm:justify-end">
              {project.liveUrl && (
                <AnimatedButton
                  as="a"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  topText={
                    <span className="flex items-center gap-2">
                      <span>LIVE</span>
                      <FaExternalLinkAlt className="text-[11px]" />
                    </span>
                  }
                  bottomText={
                    <span className="flex items-center gap-2">
                      <span>EXPLORE ↗</span>
                    </span>
                  }
                  variant="primary"
                />
              )}
              {project.github && (
                <AnimatedButton
                  as="a"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  topText={
                    <span className="flex items-center gap-2">
                      <FaGithub className="text-sm" />
                      <span>CODE</span>
                    </span>
                  }
                  bottomText={
                    <span className="flex items-center gap-2">
                      <FaGithub className="text-sm" />
                      <span>GITHUB ↗</span>
                    </span>
                  }
                  variant="dark"
                  className="!border !border-white/15 hover:!border-white/40"
                />
              )}
            </div>
          </div>
        </header>

        {/* ---------- Stats band ---------- */}
        <div className="mb-20 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3 md:mb-28">
          {project.stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#0d0d0c] px-6 py-8 text-center sm:text-left md:py-10"
            >
              <p
                className="font-display text-stat mb-2 leading-none font-black"
                style={{ color: project.accent }}
              >
                {stat.value}
              </p>
              <p className="text-muted font-mono text-[11px] tracking-widest uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* ---------- Narrative ---------- */}
        <div className="mb-20 grid grid-cols-1 gap-10 md:mb-28 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="text-warm font-mono text-xs tracking-widest uppercase">
              (Overview)
            </p>
          </div>
          <div className="md:col-span-8">
            <ScrollWordReveal
              text={project.overview}
              offset={["start 0.98", "end 0.85"]}
              className="text-light font-sans text-lg leading-relaxed sm:text-xl md:text-2xl"
            />
          </div>
        </div>

        <div className="mb-20 grid grid-cols-1 gap-10 md:mb-28 md:grid-cols-12 md:gap-8">
          <div className="space-y-10 md:col-span-5">
            <div>
              <p className="text-accent mb-4 font-mono text-xs tracking-widest uppercase">
                (The Challenge)
              </p>
              <ScrollWordReveal
                text={project.challenge}
                offset={["start 0.98", "end 0.88"]}
                className="text-light/70 font-sans text-sm leading-relaxed sm:text-base"
              />
            </div>
          </div>
          <div className="space-y-10 md:col-span-5 md:col-start-8">
            <div>
              <p className="text-accent mb-4 font-mono text-xs tracking-widest uppercase">
                (The Solution)
              </p>
              <ScrollWordReveal
                text={project.solution}
                offset={["start 0.98", "end 0.88"]}
                className="text-light/70 font-sans text-sm leading-relaxed sm:text-base"
              />
            </div>
          </div>
        </div>

        {/* ---------- Contributions ---------- */}
        <div className="mb-20 md:mb-28">
          <AnimatedHeading
            words={[{ t: "KEY" }, { t: "moves", serif: true }]}
            showLine={false}
            containerClassName="mb-10"
            className="text-[clamp(1.9rem,4.5vw,3.4rem)] text-white"
          />
          <ul className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
            {project.myRole.map((role, i) => (
              <li key={i} className="group flex items-start gap-5 py-5">
                <span className="text-accent mt-1 w-8 shrink-0 font-mono text-xs">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <ScrollWordReveal
                  text={role}
                  offset={["start 0.99", "end 0.92"]}
                  className="text-light/80 group-hover:text-light flex-1 font-sans text-sm leading-relaxed transition-colors duration-300 sm:text-base"
                />
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Parallax gallery ---------- */}
        <div className="mb-24 flex flex-col gap-12 md:mb-32 md:gap-16">
          {project.images?.map((img, i) => {
            const wide = i % 3 === 0;
            return (
              <figure
                key={`${project.slug}-img-${i}`}
                className={`relative ${wide ? "w-full" : "w-full md:w-10/12"} ${
                  i % 3 === 1 ? "md:ml-auto" : ""
                }`}
              >
                <div
                  className={`relative aspect-[21/9] overflow-hidden rounded-xl border border-[#1f1f1d] bg-[#121211] ${
                    wide ? "max-h-[500px]" : "max-h-[420px]"
                  } w-full`}
                >
                  <div className="pd-figure-parallax absolute inset-0 overflow-hidden">
                    <div
                      className="pd-figure-inner absolute inset-x-0 -top-[8%] h-[116%]"
                      style={{ willChange: "transform" }}
                    >
                      <Image
                        src={img}
                        alt={`${project.title} screenshot ${i + 1}`}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 1100px"
                        priority={i === 0}
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
                <figcaption className="text-muted mt-3 flex items-center justify-between font-mono text-[11px] tracking-widest uppercase">
                  <span>{project.title}</span>
                  <span>
                    {String(i + 1).padStart(2, "0")} /{" "}
                    {String(project.images.length).padStart(2, "0")}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* ---------- Tech stack chips ---------- */}
        <div className="mb-24 md:mb-32">
          <p className="text-warm mb-5 font-mono text-xs tracking-widest uppercase">
            Built with
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tech?.map((t) => (
              <span
                key={t}
                className="bg-surface-mid text-cream rounded-full border border-white/[0.08] px-3.5 py-1.5 font-mono text-xs"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* ---------- Prev / Next ---------- */}
        <nav
          aria-label="Project navigation"
          className="mb-20 grid grid-cols-1 border-t border-white/[0.08] md:grid-cols-2"
        >
          {prev && (
            <Link
              href={`/projects/${prev.slug}`}
              className="group border-b border-white/[0.08] py-10 no-underline md:border-r md:border-b-0 md:py-14 md:pr-10"
            >
              <p className="text-muted mb-3 flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase">
                <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1.5">
                  ←
                </span>
                Previous
              </p>
              <p className="font-display text-light/60 group-hover:text-accent text-[clamp(1.5rem,3.5vw,2.8rem)] leading-none font-black tracking-tight uppercase transition-colors duration-400">
                {prev.title}
              </p>
            </Link>
          )}
          {next && (
            <Link
              href={`/projects/${next.slug}`}
              className={`group items-end py-10 text-right no-underline md:py-14 md:pl-10 ${
                prev ? "" : "md:col-span-2"
              }`}
            >
              <p className="text-muted mb-3 flex items-center justify-end gap-2 font-mono text-[11px] tracking-widest uppercase">
                Next
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </p>
              <p className="font-display text-light/60 group-hover:text-accent text-[clamp(1.5rem,3.5vw,2.8rem)] leading-none font-black tracking-tight uppercase transition-colors duration-400">
                {next.title}
              </p>
            </Link>
          )}
        </nav>

        {/* ---------- CTA ---------- */}
        <div className="relative flex justify-center py-8">
          <div className="flex flex-col items-center text-center">
            <ScrollWordReveal
              text="Have a project in mind?"
              offset={["start 0.98", "end 0.88"]}
              className="text-muted mb-1 justify-center text-lg"
            />
            <a
              href={`mailto:${settings.email}`}
              className="text-xl font-semibold text-[#bab6b3] transition hover:text-[#d4d2d0]"
            >
              {settings.email}
            </a>
          </div>
          <button
            onClick={scrollToTop}
            className="bg-elevated-dark border-border-subtler text-muted hover:text-accent hover:border-accent hover:bg-accent/10 group absolute right-0 flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 focus:outline-none sm:h-12 sm:w-12"
            aria-label="Scroll to top"
          >
            <FaArrowUp className="h-4 w-4 transform transition-transform duration-300 group-hover:-translate-y-1 sm:h-5 sm:w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
