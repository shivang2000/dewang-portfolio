"use client";

import dynamic from "next/dynamic";
import { personal } from "@/data/personal";
import { useEffect, useState } from "react";
import TextReveal from "@/components/animations/TextReveal";
import FadeIn from "@/components/animations/FadeIn";

const CharacterScene = dynamic(
  () => import("@/components/three/CharacterScene"),
  { ssr: false }
);

export default function Hero() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full max-w-[1920px] mx-auto"
      style={{ height: "var(--vh)" }}
    >
      <div className="container-width relative h-full">
        {/* Top-left: greeting + name */}
        <div className="absolute z-[9] left-0" style={{ top: "12%" }}>
          <FadeIn direction="up" delay={0}>
            <h2 className="text-accent text-lg md:text-[22px] font-light tracking-[2px] m-0">
              Hello! I&apos;m
            </h2>
          </FadeIn>
          <TextReveal
            as="h1"
            className="text-[28px] sm:text-[30px] md:text-[40px] xl:text-[60px] font-medium tracking-[2px] leading-[0.95] m-0"
            staggerAmount={0.04}
            delay={0.2}
          >
            {personal.firstName.toUpperCase()}
          </TextReveal>
          <TextReveal
            as="h1"
            className="text-[28px] sm:text-[30px] md:text-[40px] xl:text-[60px] font-medium tracking-[2px] leading-[0.95] m-0"
            staggerAmount={0.04}
            delay={0.4}
          >
            {personal.lastName.toUpperCase()}
          </TextReveal>
        </div>

        {/* Bottom-center: tagline */}
        <FadeIn
          direction="up"
          delay={0.6}
          className={`absolute z-[9] bottom-10 left-1/2 -translate-x-1/2 text-center lg:left-[66%] lg:translate-x-0 lg:bottom-auto lg:text-left`}
        >
          <div style={{ top: isDesktop ? "51%" : undefined, transform: isDesktop ? "translateY(-50%)" : undefined, position: isDesktop ? "relative" : undefined }}>
            <h3 className="text-accent text-lg md:text-[22px] xl:text-[35px] font-light tracking-[2px] m-0">
              A Finance
            </h3>
            <h2 className="text-[32px] sm:text-[35px] md:text-[45px] xl:text-[65px] font-semibold tracking-[2px] leading-[0.95] m-0 ml-1 md:ml-5 uppercase">
              {personal.tagline.split(" ").slice(-2).join(" ")}
            </h2>
          </div>
        </FadeIn>
      </div>

      {/* 3D Character */}
      {isDesktop ? (
        <div className="character-model">
          <CharacterScene className="w-full h-full" />
        </div>
      ) : (
        <div className="absolute inset-0 z-0">
          <CharacterScene className="w-full h-full" />
        </div>
      )}
    </section>
  );
}
