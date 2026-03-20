"use client";

import { personal } from "@/data/personal";
import { MdArrowOutward, MdCopyright } from "react-icons/md";
import FadeIn from "@/components/animations/FadeIn";

export default function Contact() {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <FadeIn direction="up">
          <h3>Contact</h3>
        </FadeIn>
        <FadeIn direction="up" delay={0.2}>
          <div className="contact-flex">
            <div className="contact-box">
              <h4>Email</h4>
              <p>
                <a href={`mailto:${personal.email}`} data-cursor="disable">
                  {personal.email}
                </a>
              </p>
              <h4>Location</h4>
              <p>{personal.location}</p>
            </div>
            <div className="contact-box">
              <h4>Social</h4>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                className="contact-social"
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span>LinkedIn</span> <MdArrowOutward />
              </a>
              <h4 style={{ marginTop: 20 }}>Phone</h4>
              {personal.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  data-cursor="disable"
                  className="contact-social"
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <span>{phone}</span> <MdArrowOutward />
                </a>
              ))}
            </div>
            <div className="contact-box">
              <h2>
                Designed and Developed <br /> by{" "}
                <span>
                  {personal.firstName} {personal.lastName}
                </span>
              </h2>
              <h5>
                <MdCopyright /> {new Date().getFullYear()}
              </h5>
            </div>
          </div>
        </FadeIn>
        <FadeIn direction="up" delay={0.4}>
          <div style={{ marginTop: "40px", textAlign: "center" }}>
            <a
              href={personal.resumePath}
              download
              data-cursor="disable"
              style={{
                display: "inline-block",
                padding: "16px 40px",
                backgroundColor: "var(--accent)",
                color: "var(--background)",
                fontWeight: 600,
                fontSize: "14px",
                letterSpacing: "3px",
                textTransform: "uppercase",
                transition: "all 0.3s",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 0 30px rgba(212,168,83,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Download Resume
            </a>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
