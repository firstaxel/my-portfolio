"use client";

import { motion, AnimatePresence, Variants } from "framer-motion";
import Lenis from "lenis";
import { Copyright } from "lucide-react";
import { useTransitionState } from "next-transition-router";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

import { usePortfolioContent } from "@/components/providers/PortfolioContentProvider";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import AnimatedLink from "@/components/ui/AnimateLink";
import Magnetic from "@/components/ui/Magnetic";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useHandleLinkClick } from "@/lib/navigation";

interface MagneticHamburgerButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

const MagneticHamburgerButton: React.FC<MagneticHamburgerButtonProps> = ({
  isOpen,
  onClick,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rippleRef = useRef<HTMLSpanElement>(null);

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches ||
        !window.matchMedia("(hover: hover)").matches)
    )
      return;
    const button = buttonRef.current;
    const ripple = rippleRef.current;
    if (!button || !ripple) return;

    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const maxDistance = Math.max(
      Math.hypot(x, y),
      Math.hypot(rect.width - x, y),
      Math.hypot(x, rect.height - y),
      Math.hypot(rect.width - x, rect.height - y)
    );
    const finalScale = (maxDistance * 2) / 100;

    gsap.set(ripple, { left: x, top: y, scale: 0, opacity: 1 });
    gsap.to(ripple, {
      scale: finalScale,
      opacity: 1,
      duration: 0.6,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleButtonMouseLeave = () => {
    const button = buttonRef.current;
    const ripple = rippleRef.current;
    if (!button || !ripple) return;
    gsap.to(ripple, {
      scale: 0,
      opacity: 0,
      duration: 0.5,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;

    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      !window.matchMedia("(hover: hover)").matches;
    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, {
        x: x * 0.35,
        y: y * 0.35,
        duration: 0.4,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-auto inline-flex items-center justify-center"
    >
      <button
        ref={buttonRef}
        onClick={onClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleButtonMouseLeave}
        className="group relative flex h-12 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white/15 bg-[#141516] shadow-xl outline-none md:h-15 md:w-15"
        style={{ transformOrigin: "center" }}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
        aria-controls="fullscreen-menu"
      >
        <span
          ref={rippleRef}
          className="bg-accent pointer-events-none absolute h-[100px] w-[100px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
          style={{ transformOrigin: "center" }}
        />

        <div className="pointer-events-none relative z-10 flex h-3 w-5 items-center justify-center">
          <span
            className={`absolute h-[2px] w-full rounded-full bg-[#f0ede6] transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              isOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0 rotate-0"
            }`}
            style={{ transformOrigin: "center" }}
          />
          <span
            className={`absolute h-[2px] w-full rounded-full bg-[#f0ede6] transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              isOpen
                ? "bottom-1/2 translate-y-1/2 -rotate-45"
                : "bottom-0 rotate-0"
            }`}
            style={{ transformOrigin: "center" }}
          />
        </div>
      </button>
    </div>
  );
};

interface NavbarBrandProps {
  logoRef?: React.RefObject<any>;
  handleLinkClick: (href: string) => void;
}

const NavbarBrand: React.FC<NavbarBrandProps> = ({
  logoRef,
  handleLinkClick,
}) => {
  return (
    <Magnetic strength={0.3}>
      <Link
        ref={logoRef as any}
        href="/#top"
        onClick={(e) => {
          e.preventDefault();
          handleLinkClick("/#top");
        }}
        className="group text-warm flex cursor-pointer items-center py-1 select-none"
        aria-label="Olasubomi Olubisi Home"
      >
        <div className="ease-in-expo flex items-center justify-center transition-transform duration-500 group-hover:rotate-[360deg]">
          <Copyright className="h-[18px] w-[18px]" />
        </div>
        <div className="text-warm relative ms-2 flex items-center font-sans text-lg leading-none font-medium tracking-wide whitespace-nowrap">
          <span>codeheart</span>
          <span className="ease-in-expo relative inline-flex w-[32px] items-center overflow-hidden transition-all duration-500 group-hover:w-[86px]">
            <span className="ease-in-expo inline-block transition-transform duration-500 group-hover:-translate-x-full">
              dev
            </span>
            <span className="ease-in-expo absolute left-0 inline-block translate-x-full ps-1.5 transition-transform duration-500 group-hover:translate-x-0">
              subomi
            </span>
          </span>
        </div>
      </Link>
    </Magnetic>
  );
};

interface LinkItem {
  name: string;
  href: string;
  menuOnly?: boolean;
}

const menuSlideVariants: Variants = {
  initial: {
    x: "calc(100% + 100px)",
  },
  enter: {
    x: "0%",
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
  },
  exit: {
    x: "calc(100% + 100px)",
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
  },
};

const linkSlideVariants: Variants = {
  initial: {
    x: 80,
    opacity: 0,
  },
  enter: (i: number) => ({
    x: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.05 * i },
  }),
  exit: (i: number) => ({
    x: 80,
    opacity: 0,
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.05 * i },
  }),
};

const lineTopVariants: Variants = {
  initial: { scaleX: 0 },
  enter: {
    scaleX: 1,
    transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1], delay: 0.1 },
  },
  exit: { scaleX: 0, transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] } },
};

const lineBotVariants: Variants = {
  initial: { scaleX: 0 },
  enter: {
    scaleX: 1,
    transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1], delay: 0.15 },
  },
  exit: { scaleX: 0, transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] } },
};

const metaVariants: Variants = {
  initial: { y: 20, opacity: 0 },
  enter: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1], delay: 0.25 },
  },
  exit: { y: 20, opacity: 0, transition: { duration: 0.3, ease: "easeIn" } },
};

const curveVariants: Variants = {
  initial: {
    d: "M100 0 L200 0 L200 100 L100 100 Q-100 50 100 0",
  },
  enter: {
    d: "M100 0 L200 0 L200 100 L100 100 Q100 50 100 0",
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
  },
  exit: {
    d: "M100 0 L200 0 L200 100 L100 100 Q-100 50 100 0",
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
  },
};

function MenuCurve() {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="fill-surface pointer-events-none absolute top-0 -left-[99px] h-full w-[100px] overflow-visible stroke-none will-change-transform"
    >
      <motion.path
        variants={curveVariants}
        initial="initial"
        animate="enter"
        exit="exit"
        fill="#0d0d0c"
      />
    </svg>
  );
}

interface FullscreenMenuProps {
  onClose: () => void;
  handleLinkClick: (href: string) => void;
  links: LinkItem[];
}

const FullscreenMenu: React.FC<FullscreenMenuProps> = ({
  onClose,
  handleLinkClick,
  links,
}) => {
  const { settings } = usePortfolioContent();
  const magnetRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleMagneticMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
    index: number
  ) => {
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches ||
        !window.matchMedia("(hover: hover)").matches)
    )
      return;
    const el = magnetRefs.current[index];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const dy = (e.clientY - rect.top - rect.height / 2) * 0.25;
    gsap.to(el, { x: dx, y: dy, duration: 0.4, ease: "power2.out" });
  };

  const handleMagneticMouseLeave = (index: number) => {
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches ||
        !window.matchMedia("(hover: hover)").matches)
    )
      return;
    const el = magnetRefs.current[index];
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
  };

  return (
    <>
      <motion.div
        className="fixed inset-0 z-[9980] bg-black/65"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        onClick={onClose}
      />

      <motion.div
        variants={menuSlideVariants}
        initial="initial"
        animate="enter"
        exit="exit"
        className="bg-surface pointer-events-auto fixed top-0 right-0 z-[9981] flex h-screen w-full transform-gpu flex-col shadow-2xl will-change-transform md:w-[46%] lg:w-[45%] xl:w-[42%]"
        onClick={(e) => e.stopPropagation()}
      >
        <MenuCurve />

        <div className="relative flex h-full w-full flex-col overflow-hidden">
          <motion.div
            variants={lineTopVariants}
            style={{ transformOrigin: "left" }}
            className="bg-border-subtler absolute top-[72px] right-0 left-0 h-px"
          />
          <motion.div
            variants={lineBotVariants}
            style={{ transformOrigin: "right" }}
            className="bg-border-subtler absolute right-0 bottom-[170px] left-0 h-px md:bottom-[100px]"
          />

          <div className="border-elevated-dark flex h-20 items-center justify-between border-b px-8 sm:px-10 md:px-14">
            <span className="text-gray-mid font-mono text-xs tracking-widest uppercase">
              Navigation
            </span>
          </div>

          <nav className="absolute top-[80px] right-0 bottom-[170px] left-0 flex flex-col justify-center gap-2 px-8 sm:px-10 md:bottom-[100px] md:gap-3 md:px-14">
            {links.map((link, i) => (
              <motion.div
                key={link.href}
                custom={i}
                variants={linkSlideVariants}
                className="overflow-hidden py-1.5 md:py-2"
              >
                <div
                  ref={(el) => {
                    magnetRefs.current[i] = el;
                  }}
                  onMouseMove={(e) => handleMagneticMouseMove(e, i)}
                  onMouseLeave={() => handleMagneticMouseLeave(i)}
                  className="inline-block"
                >
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="group animate-link-row flex items-center gap-4 text-left md:gap-6"
                  >
                    <span className="text-gray-mid group-hover:text-accent font-mono text-xs transition-colors duration-300 md:text-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-cream group-hover:text-accent flex overflow-hidden text-[2.8rem] leading-none font-black tracking-tight uppercase transition-colors duration-300 sm:text-[3.4rem] md:text-[3.8rem] lg:text-[4.4rem] xl:text-[4.8rem]">
                      {link.name}
                    </span>
                    <span className="text-accent -translate-x-2 text-2xl opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:text-3xl lg:text-4xl">
                      →
                    </span>
                  </button>
                </div>
              </motion.div>
            ))}
          </nav>

          <motion.div
            variants={metaVariants}
            className="absolute right-0 bottom-0 left-0 flex h-[170px] flex-col items-start justify-between gap-4 px-8 pt-6 pb-6 sm:px-10 md:h-[100px] md:flex-row md:items-end md:gap-0 md:px-14 md:pb-10"
          >
            <div className="space-y-1 text-left">
              <p className="text-gray-mid mb-1.5 font-mono text-xs tracking-widest uppercase">
                Get in Touch
              </p>
              <Magnetic strength={0.3}>
                <a
                  href={`mailto:${settings.email}`}
                  className="group text-muted relative inline-block py-0.5 text-xs transition-colors duration-300 hover:text-white sm:text-sm"
                >
                  <span>{settings.email}</span>
                  <span className="bg-accent pointer-events-none absolute bottom-0 left-0 block h-[1.5px] w-full origin-center scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </a>
              </Magnetic>
            </div>

            <div className="flex flex-wrap justify-start gap-4 md:gap-6">
              {settings.socials
                .filter((social) => social.showInMenu)
                .map((s) => (
                  <Magnetic key={s.label} strength={0.3}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group text-gray-mid hover:text-cream relative inline-block py-1 font-mono text-xs tracking-widest uppercase transition-colors duration-300"
                    >
                      <span>{s.label}</span>
                      <span className="bg-accent pointer-events-none absolute bottom-0 left-0 block h-[1.5px] w-full origin-center scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
                    </a>
                  </Magnetic>
                ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
};

interface NavbarProps {
  hamburgerOnly?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ hamburgerOnly = false }) => {
  const { settings } = usePortfolioContent();
  const navRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLElement>(null);
  const linksContainerRef = useRef<HTMLUListElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [hasAnimated, setHasAnimated] = useState<boolean>(false);
  const lenisRef = useLenis() as React.RefObject<Lenis | null> | null;
  const lenis = lenisRef?.current;
  const { stage } = useTransitionState();
  const isTransitioning = stage === "entering" || stage === "leaving";

  useEffect(() => {
    if (hamburgerOnly) return;
    const isDone =
      typeof window !== "undefined" && window.__preloaderDone === true;
    const logo = logoRef.current;
    const linksContainer = linksContainerRef.current;
    const mobileNav = mobileNavRef.current;

    if (isDone) {
      if (logo) gsap.set(logo, { y: 0, opacity: 1 });
      if (linksContainer) {
        const links = linksContainer.querySelectorAll("li");
        gsap.set(links, { y: 0, opacity: 1 });
      }
      if (mobileNav) gsap.set(mobileNav, { y: 0, opacity: 1 });
      setHasAnimated(true);
      return;
    }

    if (logo) gsap.set(logo, { y: -30, opacity: 0 });
    if (linksContainer) {
      const links = linksContainer.querySelectorAll("li");
      gsap.set(links, { y: -30, opacity: 0 });
    }
    if (mobileNav) gsap.set(mobileNav, { y: -30, opacity: 0 });

    const handlePreloaderComplete = () => {
      if (logo) {
        gsap.to(logo, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          delay: 0.1,
        });
      }
      if (linksContainer) {
        const links = linksContainer.querySelectorAll("li");
        gsap.to(links, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.07,
          ease: "power3.out",
          delay: 0.15,
        });
      }
      if (mobileNav) {
        gsap.to(mobileNav, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          delay: 0.1,
        });
      }
      setHasAnimated(true);
    };

    window.addEventListener("preloaderComplete", handlePreloaderComplete);
    return () =>
      window.removeEventListener("preloaderComplete", handlePreloaderComplete);
  }, [hamburgerOnly]);

  useEffect(() => {
    if (hamburgerOnly) {
      if (hamburgerRef.current) {
        gsap.set(hamburgerRef.current, { opacity: 1, scale: 1 });
      }
      return;
    }

    const nav = navRef.current;
    const hamburger = hamburgerRef.current;
    const mobileNav = mobileNavRef.current;
    if (!nav || !hamburger) return;

    const scrollY = window.scrollY || window.pageYOffset;
    const scrollProgress = Math.min(scrollY / 80, 1);

    gsap.set(nav, { y: -120 * scrollProgress, opacity: 1 });
    if (mobileNav)
      gsap.set(mobileNav, { y: -190 * scrollProgress, opacity: 1 });

    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      gsap.set(hamburger, { opacity: 1, scale: 1 });
    } else {
      const aboutWrapper = document.getElementById("about-section-wrapper");
      if (aboutWrapper) {
        const aboutTop = aboutWrapper.getBoundingClientRect().top + scrollY;
        const shouldShowHamburger = scrollY >= aboutTop;
        gsap.set(hamburger, {
          opacity: shouldShowHamburger ? 1 : 0,
          scale: shouldShowHamburger ? 1 : 0,
        });
      } else {
        gsap.set(hamburger, { opacity: 0, scale: 0 });
      }
    }
  }, [hamburgerOnly]);

  useEffect(() => {
    if (hamburgerOnly) return;
    if (!hasAnimated || isTransitioning) return;

    const nav = navRef.current;
    const hamburger = hamburgerRef.current;
    const mobileNav = mobileNavRef.current;
    if (!nav || !hamburger) return;

    const isMobile = window.innerWidth < 768;

    const scrollTrigger = ScrollTrigger.create({
      trigger: "body",
      start: "top top",
      end: "+=80",
      scrub: 0.5,
      onUpdate: (self) => {
        const progress = self.progress;
        gsap.to(nav, { y: -120 * progress, duration: 0 });
        if (mobileNav) gsap.to(mobileNav, { y: -190 * progress, duration: 0 });
      },
    });

    const aboutWrapper = document.getElementById("about-section-wrapper");
    let aboutTrigger: ScrollTrigger | null = null;

    if (aboutWrapper && !isMobile) {
      aboutTrigger = ScrollTrigger.create({
        trigger: aboutWrapper,
        start: "top top",
        end: "top -200px",
        onEnter: () => {
          gsap.to(hamburger, {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: "back.out(1.7)",
          });
        },
        onLeaveBack: () => {
          gsap.to(hamburger, {
            opacity: 0,
            scale: 0,
            duration: 0.3,
            ease: "power2.in",
          });
        },
      });
    } else if (isMobile) {
      gsap.set(hamburger, { opacity: 1, scale: 1 });
    }

    return () => {
      scrollTrigger.kill();
      if (aboutTrigger) aboutTrigger.kill();
    };
  }, [hasAnimated, hamburgerOnly, isTransitioning]);

  useEffect(() => {
    if (lenis) {
      if (isMenuOpen) {
        lenis.stop();
      } else {
        lenis.start();
        ScrollTrigger.refresh();
      }
    }
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    document.body.classList.toggle("menu-open", isMenuOpen);
  }, [isMenuOpen, lenis]);

  useEffect(() => {
    if (isTransitioning && isMenuOpen) {
      setIsMenuOpen(false);
    }
  }, [isTransitioning, isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const handleLinkClick = useHandleLinkClick(setIsMenuOpen);

  const links = settings.navigation;

  const navStyle: React.CSSProperties = {
    opacity: isTransitioning ? 0 : 1,
    pointerEvents: isTransitioning ? "none" : "auto",
    transition: "opacity 0.5s ease-in-out",
  };

  return (
    <>
      {!hamburgerOnly && (
        <nav
          ref={navRef}
          className="bg-cream fixed z-50 hidden w-full py-6 md:block"
          style={navStyle}
        >
          <div className="flex w-full items-center justify-between px-6 sm:px-8 md:px-12 lg:px-16">
            <NavbarBrand logoRef={logoRef} handleLinkClick={handleLinkClick} />
            <ul
              ref={linksContainerRef}
              className="text-warm flex gap-6 font-sans text-base font-medium tracking-wider uppercase"
            >
              {links
                .filter((l) => !l.menuOnly)
                .map((link) => (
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
        </nav>
      )}

      {!hamburgerOnly && (
        <nav
          ref={mobileNavRef}
          className="mobile-navbar bg-cream/90 border-warm/10 fixed z-50 w-full border-b backdrop-blur-md md:hidden"
          style={navStyle}
        >
          <div className="flex h-20 w-full items-center justify-between px-6 sm:px-8">
            <NavbarBrand handleLinkClick={handleLinkClick} />
            <div className="h-10 w-10" />
          </div>
        </nav>
      )}

      <div
        ref={hamburgerRef}
        className="pointer-events-auto fixed top-5 right-6 z-[9982] md:top-6"
        style={
          hamburgerOnly
            ? { opacity: 1, scale: 1 }
            : {
                opacity: isTransitioning ? 0 : 0,
                scale: isTransitioning ? 0 : 0,
                pointerEvents: isTransitioning ? "none" : "auto",
                transition: "opacity 0.5s ease-in-out",
              }
        }
      >
        <MagneticHamburgerButton isOpen={isMenuOpen} onClick={toggleMenu} />
      </div>

      <AnimatePresence mode="wait">
        {isMenuOpen && !isTransitioning && (
          <FullscreenMenu
            onClose={() => setIsMenuOpen(false)}
            handleLinkClick={handleLinkClick}
            links={links}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
