"use client";

import { useEffect, useRef } from "react";

export function ProjectGrid({ children }: { children: React.ReactNode }) {
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = grid.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || !("IntersectionObserver" in window)) return;

    const cards = Array.from(element.querySelectorAll<HTMLElement>(".project-card"));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-reveal", "visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.14 });

    function applyMotionPreference() {
      observer.disconnect();
      for (const card of cards) {
        if (motion.matches || card.getBoundingClientRect().top < window.innerHeight) {
          card.removeAttribute("data-reveal");
        } else {
          card.dataset.reveal = "pending";
          observer.observe(card);
        }
      }
    }

    applyMotionPreference();
    motion.addEventListener("change", applyMotionPreference);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", applyMotionPreference);
      for (const card of cards) card.removeAttribute("data-reveal");
    };
  }, []);

  return <div className="project-grid" ref={grid} onPointerMove={event => {
    if (event.pointerType !== "mouse" || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const card = (event.target as Element).closest<HTMLElement>(".project-card");
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    card.style.setProperty("--spot-x", `${x * 100}%`);
    card.style.setProperty("--spot-y", `${y * 100}%`);
    card.style.setProperty("--pan-x", `${(0.5 - x) * 14}px`);
    card.style.setProperty("--pan-y", `${(0.5 - y) * 12}px`);
  }}>{children}</div>;
}



