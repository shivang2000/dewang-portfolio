"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface TextRevealProps {
  children: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  staggerAmount?: number;
  splitBy?: "chars" | "words";
}

export default function TextReveal({
  children,
  as: Tag = "span",
  className,
  delay = 0,
  staggerAmount = 0.03,
  splitBy = "chars",
}: TextRevealProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const containerRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    // Split text into units
    const units =
      splitBy === "chars" ? children.split("") : children.split(/(\s+)/);

    // Clear existing children safely using DOM methods
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    // Build split elements using safe DOM methods (no innerHTML)
    units.forEach((unit) => {
      const wrapper = document.createElement("span");
      wrapper.style.display = "inline-block";
      wrapper.style.overflow = "hidden";

      const inner = document.createElement("span");
      inner.style.display = "inline-block";
      inner.textContent = unit === " " ? "\u00A0" : unit;

      wrapper.appendChild(inner);
      container.appendChild(wrapper);
    });

    const innerSpans = container.querySelectorAll("span > span");

    gsap.set(innerSpans, {
      y: "110%",
      opacity: 0,
    });

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top 85%",
      onEnter: () => {
        gsap.to(innerSpans, {
          y: "0%",
          opacity: 1,
          duration: 0.6,
          stagger: staggerAmount,
          delay,
          ease: "power3.out",
        });
      },
      once: true,
    });

    return () => {
      trigger.kill();
    };
  }, [children, delay, staggerAmount, splitBy]);

  return (
    <Tag
      ref={containerRef}
      className={className}
      aria-label={children}
    >
      {children}
    </Tag>
  );
}
