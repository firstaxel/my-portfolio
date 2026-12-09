"use client";

import Lenis from "lenis";
import React, { useState, useEffect, useRef } from "react";
import { FaArrowUp } from "react-icons/fa";

import { usePortfolioContent } from "@/components/providers/PortfolioContentProvider";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import AnimatedLink from "@/components/ui/AnimateLink";
import Magnetic from "@/components/ui/Magnetic";
import { useHandleLinkClick } from "@/lib/navigation";

const Footer = () => {
  const { settings } = usePortfolioContent();
  const [currentTime, setCurrentTime] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const footerRef = useRef<HTMLElement>(null);
  const lenisRef = useLenis() as React.RefObject<Lenis | null> | null;
  const lenis = lenisRef?.current;

  useEffect(() => {
    setIsMounted(true);
    let interval: NodeJS.Timeout | number | undefined;

    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: settings.timeZone,
      });
      setCurrentTime(timeString);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          updateTime();
          interval = setInterval(updateTime, 30000);
        } else {
          if (interval) {
            clearInterval(interval);
            interval = undefined;
          }
        }
      },
      { threshold: 0 }
    );

    if (footerRef.current) observer.observe(footerRef.current);
    return () => {
      observer.disconnect();
      if (interval) clearInterval(interval);
    };
  }, [settings.timeZone]);

  const handleLinkClick = useHandleLinkClick();
  const links = settings.navigation.filter((link) => !link.menuOnly);

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="bg-ink border-border-subtle relative z-30 border-t px-6 py-12 sm:px-8 md:px-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 grid grid-cols-2 gap-8 md:mb-12 md:grid-cols-3 md:gap-12">
          <div>
            <h3 className="text-light/90 mb-4 font-sans text-base font-semibold tracking-wide sm:text-lg md:mb-6">
              Menu
            </h3>
            <ul className="text-gray-soft flex flex-col gap-3 font-sans text-xs font-medium tracking-wide uppercase sm:gap-4 sm:text-sm">
              {links.map((link) => (
                <AnimatedLink key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                  >
                    {link.name}
                  </a>
                </AnimatedLink>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-light/90 mb-4 font-sans text-base font-semibold tracking-wide sm:text-lg md:mb-6">
              Socials
            </h3>
            <ul className="text-gray-soft flex flex-col gap-3 font-sans text-xs font-medium tracking-wide uppercase sm:gap-4 sm:text-sm">
              {settings.socials.map((s) => (
                <AnimatedLink key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </AnimatedLink>
              ))}
            </ul>
          </div>

          <div className="col-span-2 mt-6 md:col-span-1 md:mt-0">
            <h3 className="text-light/90 mb-2 font-sans text-base font-semibold tracking-wide sm:text-lg md:mb-6">
              Local Time
            </h3>
            <p className="text-gray-soft font-sans text-sm font-medium tracking-wide sm:text-base">
              {isMounted && currentTime
                ? `${currentTime} ${settings.timeZoneLabel}`
                : "Loading local time..."}
            </p>
          </div>
        </div>

        <div className="flex justify-end">
          <Magnetic strength={0.4}>
            <button
              onClick={scrollToTop}
              className="bg-elevated-dark border-border-subtler text-gray-soft hover:text-accent hover:border-accent hover:bg-accent/10 group flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 focus:outline-none sm:h-12 sm:w-12"
              aria-label="Scroll to top"
            >
              <FaArrowUp className="h-4 w-4 transform transition-transform duration-300 group-hover:-translate-y-1 sm:h-5 sm:w-5" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
