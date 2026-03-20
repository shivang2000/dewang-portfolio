"use client";

import { FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { HiArrowDownTray } from "react-icons/hi2";
import { personal } from "@/data/personal";

export default function SocialIcons() {
  return (
    <div className="fixed left-4 lg:left-8 bottom-0 z-40 hidden md:flex flex-col items-center gap-5">
      <a
        href={personal.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="text-text-secondary hover:text-accent transition-colors"
        data-cursor="disable"
      >
        <FaLinkedinIn size={18} />
      </a>
      <a
        href={`mailto:${personal.email}`}
        aria-label="Email"
        className="text-text-secondary hover:text-accent transition-colors"
        data-cursor="disable"
      >
        <HiOutlineMail size={20} />
      </a>
      <a
        href={personal.resumePath}
        download
        aria-label="Download Resume"
        className="text-text-secondary hover:text-accent transition-colors"
        data-cursor="disable"
      >
        <HiArrowDownTray size={18} />
      </a>
      <div className="w-px h-24 bg-border-custom" />
    </div>
  );
}
