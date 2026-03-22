"use client";

import { personal } from "@/data/personal";
import TextReveal from "@/components/animations/TextReveal";
import FadeIn from "@/components/animations/FadeIn";

export default function About() {
  const stats = [
    { value: "8+", label: "Years Experience" },
    { value: "MBA", label: "Credentials" },
    { value: "PwC", label: "Big Four Alumni" },
    { value: "30M+", label: "USD Portfolio" },
  ];

  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <TextReveal as="h3" className="title" splitBy="chars" staggerAmount={0.04}>
          About Me
        </TextReveal>
        <FadeIn direction="up" delay={0.2}>
          <ul className="about-bio-list">
            {personal.bio.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </FadeIn>
        <FadeIn direction="up" delay={0.4}>
          <div style={{ display: "flex", gap: "30px", flexWrap: "wrap", marginTop: "40px" }}>
            {stats.map((stat, i) => (
              <div key={stat.label} style={{ display: "flex", alignItems: "center", gap: i < stats.length - 1 ? "30px" : 0 }}>
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontSize: "32px", fontWeight: 700, color: "var(--accent)", fontFamily: "var(--font-geist-mono)", margin: 0 }}>
                    {stat.value}
                  </p>
                  <p style={{ fontSize: "11px", color: "var(--text-secondary)", marginTop: "4px", letterSpacing: "1px" }}>
                    {stat.label}
                  </p>
                </div>
                {i < stats.length - 1 && (
                  <div style={{ width: "1px", height: "40px", background: "var(--accent)", opacity: 0.2 }} />
                )}
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
