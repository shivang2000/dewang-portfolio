"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
  duration?: number;
  threshold?: number;
}

export default function FadeIn({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 0.8,
  threshold = 0.2,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const offsets = {
      up: { y: 40, x: 0 },
      down: { y: -40, x: 0 },
      left: { x: 40, y: 0 },
      right: { x: -40, y: 0 },
    };

    const offset = offsets[direction];

    gsap.set(ref.current, {
      opacity: 0,
      y: offset.y,
      x: offset.x,
    });

    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: `top ${100 - threshold * 100}%`,
      onEnter: () => {
        gsap.to(ref.current, {
          opacity: 1,
          y: 0,
          x: 0,
          duration,
          delay,
          ease: "power3.out",
        });
      },
      once: true,
    });

    return () => {
      trigger.kill();
    };
  }, [direction, delay, duration, threshold]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
