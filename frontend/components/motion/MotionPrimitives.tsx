"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  delayMs?: number;
  distancePx?: number;
  durationMs?: number;
}

/**
 * Progressive scroll-triggered reveal built on Web Animations API.
 * Keeps DOM default visible (opacity 1) in SSR / no-JS / test environments
 * and runs GPU-composited transform+opacity entrance on first viewport entry.
 */
export function Reveal({
  children,
  delayMs = 0,
  distancePx = 14,
  durationMs = 480,
  className,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || animatedRef.current || typeof el.animate !== "function") return;

    const runAnimation = () => {
      if (animatedRef.current) return;
      animatedRef.current = true;
      const reduced = prefersReducedMotion();
      try {
        el.animate(
          reduced
            ? [{ opacity: 0.35 }, { opacity: 1 }]
            : [
                { opacity: 0.01, transform: `translate3d(0, ${distancePx}px, 0)` },
                { opacity: 1, transform: "translate3d(0, 0, 0)" },
              ],
          {
            duration: reduced ? 160 : durationMs,
            delay: reduced ? 0 : delayMs,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "backwards",
          }
        );
      } catch {
        // Fallback silently if browser WAAPI animation fails
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const rect = el.getBoundingClientRect();
    const inInitialFold = rect.top < window.innerHeight * 0.95 && rect.bottom > 0;
    if (inInitialFold) {
      runAnimation();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delayMs, distancePx, durationMs]);

  return (
    <div ref={ref} className={cn(className)} {...props}>
      {children}
    </div>
  );
}

interface ScaleBarProps extends React.HTMLAttributes<HTMLDivElement> {
  delayMs?: number;
  durationMs?: number;
}

/**
 * Draws horizontal progress/allocation segments with transform scaleX on viewport entry.
 */
export function ScaleBar({
  delayMs = 80,
  durationMs = 560,
  className,
  style,
  children,
  ...props
}: ScaleBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || animatedRef.current || typeof el.animate !== "function") return;

    const runBar = () => {
      if (animatedRef.current) return;
      animatedRef.current = true;
      const reduced = prefersReducedMotion();
      try {
        el.animate(
          reduced
            ? [{ opacity: 0.5 }, { opacity: 1 }]
            : [
                { opacity: 0.4, transform: "scaleX(0.08)" },
                { opacity: 1, transform: "scaleX(1)" },
              ],
          {
            duration: reduced ? 160 : durationMs,
            delay: reduced ? 0 : delayMs,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "backwards",
          }
        );
      } catch {
        // No-op fallback
      }
    };

    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          runBar();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delayMs, durationMs]);

  return (
    <div
      ref={ref}
      className={cn("origin-left", className)}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
}

interface AnimatedNumberProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  signed?: boolean;
  localeString?: boolean;
  durationMs?: number;
  className?: string;
}

/**
 * Smoothly tweens telemetry and financial readouts on updates while keeping initial render exact.
 */
export function AnimatedNumber({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  signed = false,
  localeString = false,
  durationMs = 340,
  className,
}: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const previousRef = useRef(value);

  useEffect(() => {
    const startVal = previousRef.current;
    if (startVal === value) return;
    previousRef.current = value;

    if (prefersReducedMotion() || typeof requestAnimationFrame === "undefined") {
      const id = requestAnimationFrame(() => setDisplayValue(value));
      return () => cancelAnimationFrame(id);
    }

    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(startVal + (value - startVal) * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, durationMs]);

  const rounded = Number(displayValue.toFixed(decimals));
  const sign = signed && rounded > 0 ? "+" : "";
  const formatted = localeString
    ? rounded.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    : displayValue.toFixed(decimals);

  return (
    <span className={cn("tabular-nums", className)}>
      {prefix}
      {sign}
      {formatted}
      {suffix}
    </span>
  );
}
