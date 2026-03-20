"use client";

import { useState } from "react";
import { personal } from "@/data/personal";
import { navLinks } from "@/data/navigation";
import HoverLinks from "@/components/HoverLinks";
import { HiMenuAlt4, HiX } from "react-icons/hi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[9999]">
        <div className="container-width flex items-center justify-between py-5 md:py-7 lg:py-9">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="text-base md:text-lg font-bold tracking-tight hover:text-accent-light transition-colors"
            data-cursor="disable"
          >
            {personal.initials}
          </a>

          {/* Desktop: email */}
          <a
            href={`mailto:${personal.email}`}
            className="hidden lg:block text-sm lg:text-base text-text-secondary hover:text-accent transition-colors tracking-wide font-medium absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            data-cursor="disable"
          >
            {personal.email}
          </a>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-10 lg:gap-20">
            {navLinks.map((link) => (
              <li
                key={link.href}
                className="text-xs md:text-sm lg:text-base tracking-widest text-text-secondary font-semibold cursor-pointer"
              >
                <a
                  data-href={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                >
                  <HoverLinks text={link.label} />
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-text-primary hover:text-accent transition-colors cursor-pointer"
            aria-label="Toggle menu"
            data-cursor="disable"
          >
            {isOpen ? <HiX size={24} /> : <HiMenuAlt4 size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border-custom">
            <ul className="container-width flex flex-col gap-6 py-8">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-sm tracking-widest text-text-secondary hover:text-accent transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${personal.email}`}
                  className="text-sm text-text-secondary hover:text-accent transition-colors font-mono"
                >
                  {personal.email}
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>

      {/* Glowing orbs */}
      <div className="landing-circle1" />
      <div className="landing-circle2" />
      {/* Nav fade gradient */}
      <div className="nav-fade" />
    </>
  );
}
