"use client";

import { useEffect, useState, useCallback } from "react";
import { useLoading, startProgress } from "@/providers/LoadingProvider";
import Marquee from "react-fast-marquee";
import { personal } from "@/data/personal";

export default function Loading() {
  const { setIsLoading, percent, setPercent } = useLoading();
  const [clicked, setClicked] = useState(false);
  const loaded = percent >= 100;

  // Fast progress: fills in ~600ms, then auto-enter after brief pause
  useEffect(() => {
    const progress = startProgress(setPercent);

    // Safety: force complete after 1s no matter what
    const safety = setTimeout(() => progress.clear(), 1000);

    return () => clearTimeout(safety);
  }, [setPercent]);

  // Auto-enter 300ms after reaching 100%
  useEffect(() => {
    if (loaded && !clicked) {
      const t = setTimeout(() => handleEnter(), 300);
      return () => clearTimeout(t);
    }
  }, [loaded, clicked]);

  const handleEnter = useCallback(() => {
    setClicked(true);
    // Pill expand animation takes ~500ms, dismiss loading after
    setTimeout(() => {
      document.body.style.overflowY = "auto";
      setIsLoading(false);
    }, 500);
  }, [setIsLoading]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const target = e.currentTarget;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      target.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    },
    []
  );

  return (
    <>
      <div className="loading-header">
        <span className="loader-title">{personal.initials}</span>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee">
          <Marquee>
            <span>Finance Business Partner</span>
            <span>Strategic Advisor</span>
            <span>Finance Business Partner</span>
            <span>Strategic Advisor</span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap ${clicked ? "loading-clicked" : ""}`}
          onMouseMove={handleMouseMove}
        >
          <div className="loading-hover" />
          <div
            className={`loading-button ${loaded ? "loading-complete" : ""}`}
          >
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{Math.min(percent, 100)}%</span>
                </div>
              </div>
              <div className="loading-box" />
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
