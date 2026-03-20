"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "@/lib/gsap";

export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    // Sync Lenis scroll with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Use GSAP ticker for smooth RAF loop
    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    // Import gsap dynamically to use ticker
    import("@/lib/gsap").then(({ gsap }) => {
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    });

    return () => {
      lenis.destroy();
      import("@/lib/gsap").then(({ gsap }) => {
        gsap.ticker.remove(tickerCallback);
      });
    };
  }, []);

  return <>{children}</>;
}
