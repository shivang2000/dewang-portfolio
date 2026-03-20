"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import SocialIcons from "@/components/layout/SocialIcons";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Expertise from "@/components/sections/Expertise";
import Career from "@/components/sections/Career";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import LenisProvider from "@/providers/LenisProvider";
import ScrollProgress from "@/components/animations/ScrollProgress";
import { LoadingProvider, useLoading } from "@/providers/LoadingProvider";

const Loading = dynamic(() => import("@/components/Loading"), { ssr: false });
const Cursor = dynamic(() => import("@/components/Cursor"), { ssr: false });

function MainContent() {
  const { isLoading } = useLoading();
  const [showMain, setShowMain] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      // Small delay then fade in main content
      setTimeout(() => setShowMain(true), 100);
    }
  }, [isLoading]);

  return (
    <>
      {isLoading && <Loading />}
      <Cursor />
      <div className={showMain ? "main-active" : ""} style={{ opacity: isLoading ? 0 : undefined }}>
        <LenisProvider>
          <ScrollProgress />
          <Navbar />
          <SocialIcons />
          <main>
            <Hero />
            <About />
            <Expertise />
            <Career />
            <Projects />
            <Contact />
          </main>
        </LenisProvider>
      </div>
    </>
  );
}

export default function Home() {
  return (
    <LoadingProvider>
      <MainContent />
    </LoadingProvider>
  );
}
