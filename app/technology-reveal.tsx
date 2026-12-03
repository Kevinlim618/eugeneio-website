"use client";

import { useEffect, useRef } from "react";

export function TechnologyReveal({ children }: { children: React.ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const tiles = Array.from(element.querySelectorAll<HTMLElement>(".technology-tiles > li"));
    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.intersectionRatio >= 0.16)
        .sort((a, b) => tiles.indexOf(a.target as HTMLElement) - tiles.indexOf(b.target as HTMLElement));

      visible.forEach((entry, index) => {
        const tile = entry.target as HTMLElement;
        tile.style.setProperty("--technology-delay", `${index * 45}ms`);
        tile.dataset.revealed = "";
        observer.unobserve(tile);
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -6% 0px" });

    tiles.forEach(tile => observer.observe(tile));
    return () => {
      observer.disconnect();
      tiles.forEach(tile => {
        tile.removeAttribute("data-revealed");
        tile.style.removeProperty("--technology-delay");
      });
    };
  }, []);

  return <div className="technology-list" ref={container}>{children}</div>;
}
