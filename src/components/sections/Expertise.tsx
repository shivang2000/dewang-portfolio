"use client";

import { useEffect, useRef } from "react";
import { expertise } from "@/data/expertise";
import { ScrollTrigger } from "@/lib/gsap";
import FadeIn from "@/components/animations/FadeIn";

export default function Expertise() {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);

  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };

  useEffect(() => {
    const handlers = new Map<HTMLDivElement, () => void>();
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container, index) => {
        if (container) {
          container.classList.remove("what-noTouch");
          const handler = () => handleClick(container);
          handlers.set(container, handler);
          container.addEventListener("click", handler);
          if (index === 0) container.classList.add("what-content-active");
        }
      });
    }
    return () => {
      handlers.forEach((handler, container) => {
        container.removeEventListener("click", handler);
      });
    };
  }, []);

  return (
    <div className="whatIDO" id="expertise">
      <div className="what-box">
        <FadeIn direction="left">
          <h2 className="title">
            W<span className="hat-h2">HAT</span>
            <div>
              I<span className="do-h2"> DO</span>
            </div>
          </h2>
        </FadeIn>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line x1="0" y1="0" x2="0" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="7,7" />
              <line x1="100%" y1="0" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="7,7" />
            </svg>
          </div>
          {expertise.map((area, index) => (
            <div
              key={area.title}
              className="what-content what-noTouch"
              ref={(el) => setRef(el, index)}
            >
              <div className="what-border1">
                <svg height="100%">
                  <line x1="0" y1="0" x2="100%" y2="0" stroke="white" strokeWidth="2" strokeDasharray="6,6" />
                  <line x1="0" y1="100%" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="6,6" />
                </svg>
              </div>
              <div className="what-corner" />
              <div className="what-content-in">
                <h3>{area.title}</h3>
                <h4>{area.subtitle}</h4>
                <p>{area.description}</p>
                <h5>Skillset & tools</h5>
                <div className="what-content-flex">
                  {area.skills.map((skill) => (
                    <div key={skill} className="what-tags">
                      {skill}
                    </div>
                  ))}
                </div>
                <div className="what-arrow" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);
    siblings.forEach((sibling) => {
      if (sibling !== container && sibling.classList.contains("what-content")) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
