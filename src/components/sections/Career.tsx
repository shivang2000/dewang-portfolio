"use client";

import { useEffect } from "react";
import { career } from "@/data/career";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import FadeIn from "@/components/animations/FadeIn";

export default function Career() {
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".career-section",
        start: "top 30%",
        end: "100% center",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    tl.fromTo(
      ".career-timeline",
      { maxHeight: "10%" },
      { maxHeight: "100%", duration: 0.5 },
      0
    )
      .fromTo(
        ".career-timeline",
        { opacity: 0 },
        { opacity: 1, duration: 0.1 },
        0
      )
      .fromTo(
        ".career-info-box",
        { opacity: 0 },
        { opacity: 1, stagger: 0.1, duration: 0.5 },
        0
      )
      .fromTo(
        ".career-dot",
        { animationIterationCount: "infinite" },
        { animationIterationCount: "1", delay: 0.3, duration: 0.1 },
        0
      );

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === document.querySelector(".career-section")) t.kill();
      });
    };
  }, []);

  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <FadeIn direction="up">
          <h2>
            My career <span>&</span>
            <br /> experience
          </h2>
        </FadeIn>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot" />
          </div>
          {career.map((entry, index) => (
            <div className="career-info-box" key={index}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{entry.role}</h4>
                  <h5>{entry.company}</h5>
                </div>
                <h3>{entry.yearLabel}</h3>
              </div>
              <p>{entry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
