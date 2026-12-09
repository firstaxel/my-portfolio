"use client";

import React, { useRef, useEffect, ElementType } from "react";

import { gsap } from "@/lib/gsap";

interface AnimatedButtonProps {
  onClick?: (e: React.MouseEvent<any>) => void;
  topText: React.ReactNode;
  bottomText: React.ReactNode;
  variant?: "light" | "primary" | "outline" | "dark";
  className?: string;
  as?: ElementType;
  disabled?: boolean;
  [key: string]: any;
}

const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  onClick,
  topText,
  bottomText,
  variant = "dark",
  className = "",
  as = "button",
  disabled = false,
  ...props
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<any>(null);
  const rippleRef = useRef<HTMLSpanElement>(null);

  const Component = as;

  let bgColor,
    textColor,
    borderColor,
    rippleColor,
    hoverBgColor,
    originalBgColor;
  switch (variant) {
    case "light":
      bgColor = "bg-transparent";
      textColor = "text-[#141516]";
      borderColor = "border-2 border-[#141516]";
      rippleColor = "rgba(20, 21, 22, 0.1)";
      hoverBgColor = "rgba(20, 21, 22, 0.06)";
      originalBgColor = "transparent";
      break;
    case "primary":
      bgColor = "bg-accent";
      textColor = "text-white";
      borderColor = "border border-[#C45D3E]";
      rippleColor = "rgba(255, 255, 255, 0.25)";
      hoverBgColor = "#b85133";
      originalBgColor = "#C45D3E";
      break;
    case "outline":
      bgColor = "bg-transparent";
      textColor = "text-[#4a4744]";
      borderColor = "border border-[#141516]/25";
      rippleColor = "rgba(20, 21, 22, 0.08)";
      hoverBgColor = "rgba(20, 21, 22, 0.04)";
      originalBgColor = "transparent";
      break;
    case "dark":
    default:
      bgColor = "bg-[#141516]";
      textColor = "text-[#f0ede6]";
      borderColor = "border border-[#141516]";
      rippleColor = "rgba(255, 255, 255, 0.15)";
      hoverBgColor = "#242422";
      originalBgColor = "#141516";
      break;
  }

  const handleMouseEnter = (e: React.MouseEvent<any>) => {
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
      opacity: 0.6,
      duration: 0.6,
      ease: "power2.out",
    });
    gsap.to(button, {
      backgroundColor: hoverBgColor,
      duration: 0.4,
      ease: "power2.out",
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
    });
    gsap.to(button, {
      backgroundColor: originalBgColor,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  useEffect(() => {
    const el = buttonRef.current;
    if (!el || disabled) return;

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
  }, [disabled]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-auto inline-flex items-center justify-center md:-m-8 md:p-8"
    >
      <Component
        ref={buttonRef}
        onClick={onClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleButtonMouseLeave}
        disabled={disabled}
        className={`relative h-10 overflow-hidden rounded-full px-4 text-xs outline-none sm:px-6 md:h-12 md:px-8 md:text-sm ${bgColor} ${textColor} ${borderColor} group inline-flex cursor-pointer items-center justify-center font-medium ${className}`}
        style={{ transformOrigin: "center" }}
        {...props}
      >
        <span
          ref={rippleRef}
          className="pointer-events-none absolute h-[100px] w-[100px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ backgroundColor: rippleColor, opacity: 0 }}
        />

        <span className="relative z-10 flex h-full items-center justify-center transition-transform duration-400 ease-in-out group-hover:-translate-y-full">
          {topText}
        </span>

        <span className="absolute inset-0 top-full z-10 flex h-full items-center justify-center transition-transform duration-400 ease-in-out group-hover:-translate-y-full">
          {bottomText}
        </span>
      </Component>
    </div>
  );
};

export default AnimatedButton;
