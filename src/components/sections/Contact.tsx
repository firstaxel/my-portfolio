"use client";

import type React from "react";
import { useEffect, useRef, useState } from "react";

import { usePortfolioContent } from "@/components/providers/PortfolioContentProvider";
import AnimatedButton from "@/components/ui/AnimatedButton";
import AnimatedHeading from "@/components/ui/AnimateHeading";
import ScrollWordReveal from "@/components/ui/ScrollWordReveal";
import { gsap, useGSAP } from "@/lib/gsap";
import { EASE } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

const Contact = () => {
  const { settings } = usePortfolioContent();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const headingWords = [{ t: "LET'S" }, { t: "talk", serif: true }];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(
    null
  );
  const [successMessage, setSuccessMessage] = useState<string>("");

  useEffect(() => {
    if (submitStatus) {
      const timer = setTimeout(() => setSubmitStatus(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [submitStatus]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            setErrors({});
            setSubmitStatus(null);
          }
        });
      },
      { threshold: 0, rootMargin: "0px" }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      if (reduced) return;
      const card = cardRef.current;
      const cta = ctaRef.current;

      // One-shot, NON-scrubbed reveals. Scrubbed positional parallax snapped
      // whenever ScrollTrigger.refresh() re-mapped scroll->progress (fonts,
      // images, pins). Non-scrubbed tweens hold their end state forever, so
      // a jump is impossible by construction.
      if (card) {
        gsap.fromTo(
          card,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: EASE.outCubic,
            scrollTrigger: { trigger: card, start: "top 90%", once: true },
          }
        );
      }
      if (cta) {
        gsap.fromTo(
          cta,
          { x: 48, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: EASE.outCubic,
            scrollTrigger: { trigger: cta, start: "top 94%", once: true },
          }
        );
      }
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateMessage = (text: string) => {
    const trimmed = text.trim();
    if (trimmed.length < 30) return false;
    const words = trimmed.split(/\s+/).filter(Boolean);
    return words.length >= 5;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email))
        newErrors.email = "Please enter a valid email address";
    }

    if (!formData.message.trim()) newErrors.message = "Message is required";
    else if (!validateMessage(formData.message))
      newErrors.message =
        "Please enter a meaningful message (at least 30 characters, 5 words)";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      const data = (await response.json()) as {
        success: boolean;
        message?: string;
        error?: string;
      };
      if (response.ok && data.success) {
        setSubmitStatus("success");
        setSuccessMessage(
          data.message || "Thank you! Your message has been sent successfully."
        );
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmitStatus("error");
        if (data?.error) {
          setErrors({ server: data.error });
        }
      }
    } catch {
      clearTimeout(timeoutId);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isDisabled = isSubmitting;

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="bg-ink text-light relative overflow-hidden pt-12 pb-16 md:pt-14 md:pb-24"
    >
      <div
        ref={containerRef}
        className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-12 lg:px-16"
      >
        <div
          ref={cardRef}
          className="bg-surface text-light border-elevated-dark rounded-3xl border p-8 sm:p-12 md:p-16 lg:p-20"
          style={{ willChange: "transform" }}
        >
          <AnimatedHeading
            words={headingWords}
            className="text-light mb-6 text-[clamp(2.75rem,8.5vw,7.5rem)] tracking-tight"
          />
          <div className="mb-12 max-w-2xl">
            <ScrollWordReveal
              text={settings.contactMessage}
              offset={["start 0.95", "end 0.7"]}
              className="text-gray-soft font-sans text-base leading-relaxed sm:text-lg"
            />
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-surface-mid mx-auto max-w-2xl space-y-6 rounded-2xl border border-white/[0.04] p-6 sm:p-8"
          >
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="text-muted text-sm font-medium sm:text-base"
              >
                Your Name <span className="text-red-400">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                autoComplete="name"
                className={`bg-surface text-cream focus:border-accent focus:ring-accent/30 w-full rounded-xl border border-white/[0.08] px-4 py-3 text-sm placeholder-[#6a6a68] transition-all duration-300 focus:ring-1 focus:outline-none sm:text-base ${
                  errors.name ? "border-red-500 focus:border-red-500" : ""
                }`}
                disabled={isDisabled}
              />
              {errors.name && (
                <p className="text-xs text-red-400 sm:text-sm">{errors.name}</p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-muted text-sm font-medium sm:text-base"
              >
                Your Email <span className="text-red-400">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                placeholder="you@example.com"
                className={`bg-surface text-cream focus:border-accent focus:ring-accent/30 w-full rounded-xl border border-white/[0.08] px-4 py-3 text-sm placeholder-[#6a6a68] transition-all duration-300 focus:ring-1 focus:outline-none sm:text-base ${
                  errors.email ? "border-red-500 focus:border-red-500" : ""
                }`}
                disabled={isDisabled}
              />
              {errors.email && (
                <p className="text-xs text-red-400 sm:text-sm">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="text-muted text-sm font-medium sm:text-base"
              >
                Message <span className="text-red-400">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className={`bg-surface text-cream focus:border-accent focus:ring-accent/30 w-full resize-none rounded-xl border border-white/[0.08] px-4 py-3 text-sm placeholder-[#6a6a68] transition-all duration-300 focus:ring-1 focus:outline-none sm:text-base ${
                  errors.message ? "border-red-500 focus:border-red-500" : ""
                }`}
                disabled={isDisabled}
              />
              {errors.message && (
                <p className="text-xs text-red-400 sm:text-sm">
                  {errors.message}
                </p>
              )}
              <p className="text-warm text-xs">
                {formData.message.length} / 30 minimum characters
              </p>
            </div>

            <div role="status" aria-live="polite">
              {errors.server && (
                <div className="mb-4 rounded-xl border border-red-600/40 bg-red-900/20 p-4">
                  <p className="text-sm text-red-400">{errors.server}</p>
                </div>
              )}

              {submitStatus === "success" && (
                <div className="mb-4 rounded-xl border border-green-600/40 bg-green-900/20 p-4">
                  <p className="text-sm text-green-400">{successMessage}</p>
                </div>
              )}

              {submitStatus === "error" && !errors.server && (
                <div className="mb-4 rounded-xl border border-red-600/40 bg-red-900/20 p-4">
                  <p className="text-sm text-red-400">
                    Something went wrong. Please try again later.
                  </p>
                </div>
              )}
            </div>

            <div className="flex w-full justify-center md:justify-start">
              <button
                type="submit"
                disabled={isDisabled}
                className="inline-block cursor-pointer border-0 bg-transparent p-0 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <AnimatedButton
                  topText={isDisabled ? "PLEASE WAIT..." : "SEND MESSAGE"}
                  bottomText={isDisabled ? "PROCESSING" : "PROCEED →"}
                  variant="primary"
                  as="span"
                  className={isDisabled ? "pointer-events-none" : ""}
                />
              </button>
            </div>
          </form>

          <div className="border-elevated-dark mt-16 flex w-full flex-col items-center justify-center border-t pt-12 text-center">
            <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center text-center">
              <p className="text-warm mb-3 text-center font-mono text-xs tracking-widest uppercase">
                Direct Contact
              </p>

              <div
                ref={ctaRef}
                className="inline-block"
                style={{ willChange: "transform" }}
              >
                <button
                  type="button"
                  aria-label={`Copy ${settings.email} to clipboard`}
                  onClick={() => {
                    navigator.clipboard.writeText(settings.email);
                    const toast = document.getElementById("email-copy-toast");
                    if (toast) {
                      toast.style.opacity = "1";
                      toast.style.transform = "translateY(0)";
                      setTimeout(() => {
                        toast.style.opacity = "0";
                        toast.style.transform = "translateY(8px)";
                      }, 2000);
                    }
                  }}
                  className="group text-light font-display hover:text-accent relative inline-flex max-w-full cursor-pointer items-center justify-center text-center leading-tight font-black uppercase transition-colors duration-300"
                  style={{
                    fontSize: "clamp(1.1rem, 4.2vw, 3rem)",
                  }}
                >
                  <span className="break-all sm:break-normal">
                    {settings.email}
                  </span>
                  <span className="bg-accent absolute bottom-0 left-0 block h-[2px] w-full origin-center scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100" />
                </button>
              </div>

              <span className="text-warm/70 mt-2 block text-center font-mono text-[11px] tracking-widest uppercase">
                Click to copy email address
              </span>
            </div>
          </div>
        </div>
      </div>

      <div
        id="email-copy-toast"
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed right-8 bottom-8 z-[9998]"
        style={{
          background: "#C45D3E",
          color: "white",
          fontFamily: "monospace",
          fontSize: "0.75rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          padding: "0.75rem 1.25rem",
          borderRadius: "9999px",
          opacity: 0,
          transform: "translateY(8px)",
          transition: "opacity 0.3s ease, transform 0.3s ease",
        }}
      >
        ✓ Copied to clipboard
      </div>
    </section>
  );
};

export default Contact;
