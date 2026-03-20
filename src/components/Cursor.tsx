"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let hover = false;
    const cursor = cursorRef.current!;
    const mousePos = { x: 0, y: 0 };
    const cursorPos = { x: 0, y: 0 };

    const onMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
    };

    document.addEventListener("mousemove", onMouseMove);

    let rafId: number;
    const loop = () => {
      if (!hover) {
        const delay = 6;
        cursorPos.x += (mousePos.x - cursorPos.x) / delay;
        cursorPos.y += (mousePos.y - cursorPos.y) / delay;
        gsap.to(cursor, { x: cursorPos.x, y: cursorPos.y, duration: 0.1 });
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    // Listen for data-cursor elements
    const elements = document.querySelectorAll("[data-cursor]");
    const overHandlers: Array<[Element, () => void]> = [];
    const outHandlers: Array<[Element, () => void]> = [];

    elements.forEach((el) => {
      const element = el as HTMLElement;

      const overFn = () => {
        if (element.dataset.cursor === "disable") {
          cursor.classList.add("cursor-disable");
        }
      };
      const outFn = () => {
        cursor.classList.remove("cursor-disable");
        hover = false;
      };

      element.addEventListener("mouseover", overFn);
      element.addEventListener("mouseout", outFn);
      overHandlers.push([element, overFn]);
      outHandlers.push([element, outFn]);
    });

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
      overHandlers.forEach(([el, fn]) =>
        el.removeEventListener("mouseover", fn)
      );
      outHandlers.forEach(([el, fn]) =>
        el.removeEventListener("mouseout", fn)
      );
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef} />;
}
