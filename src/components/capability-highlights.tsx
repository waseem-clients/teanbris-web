"use client";

import { landingCapabilities } from "@/content/landing";
import { useEffect, useRef, type CSSProperties } from "react";

const capabilities = landingCapabilities;

type CapabilityIcon = (typeof capabilities)[number]["icon"];

function CapabilityIcon({ kind }: { kind: CapabilityIcon }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "voice" && <><rect x="26" y="10" width="12" height="26" rx="6"/><path d="M20 29v3a12 12 0 0 0 24 0v-3M32 44v10m-8 0h16M13 24v12m-6-8v4m44-8v12m6-8v4"/><path d="M30 17h4m-4 5h4"/></>}
      {kind === "image" && <><rect x="14" y="12" width="38" height="32" rx="3"/><circle cx="25" cy="22" r="3"/><path d="m15 36 11-10 9 8 7-6 10 9M9 22 6 47l36 6 2-5"/></>}
      {kind === "text" && <><path d="M19 9h23l9 9v36H19Z"/><path d="M42 9v10h9M26 27h18M26 34h18M26 41h12M13 17H9v37h4"/><path d="m26 17 2 2 4-5"/></>}
      {kind === "multimodal" && <><rect x="5" y="10" width="23" height="19" rx="3"/><path d="m8 24 6-6 5 5 4-4 5 6"/><circle cx="12" cy="15" r="1"/><rect x="38" y="8" width="12" height="19" rx="6"/><path d="M34 20a10 10 0 0 0 20 0M44 30v5m-5 0h10"/><rect x="8" y="39" width="21" height="16" rx="3"/><path d="m17 43 6 4-6 4Z"/><path d="M38 43h17M38 49h17M38 55h11M32 29v7m-4-4h8"/></>}
    </svg>
  );
}

export function CapabilityHighlights() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const desktop = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let pinTop = 0;
    let pinned = false;
    const cards = Array.from(grid.children) as HTMLLIElement[];
    let offsets: number[] = [];
    const reset = () => {
      section.style.cssText = "";
      grid.style.cssText = "";
      for (const card of cards) {
        card.style.removeProperty("transform");
        card.style.removeProperty("z-index");
        card.style.removeProperty("opacity");
        for (const child of Array.from(card.children)) (child as HTMLElement).style.removeProperty("opacity");
      }
    };

    function render() {
      frame = 0;
      if (!section || !grid || !pinned) return;
      const bounds = section.getBoundingClientRect();
      const travel = Math.max(1, bounds.height - grid.offsetHeight);
      // Start opening on entry. Pin at the center for the rest of the reveal.
      const entry = Math.max(0, window.innerHeight - pinTop - 100);
      const distance = pinTop + entry - bounds.top;
      const t = Math.min(1, Math.max(0, distance / (entry + travel * 0.8)));
      const open = 1 - (1 - t) ** 2;
      // The two outer cards travel three grid steps apart. Fit the inner
      // pair only into the space already cleared between them.
      const inner = Math.max(0, (3 * open - 1) / 2);
      cards.forEach((card, index) => {
        const middle = index === 1 || index === 2;
        const scale = middle ? inner : 1;
        const x = offsets[index] * (1 - (middle ? inner : open));
        card.style.transform = `translate3d(${x}px,0,0) scale(${scale})`;
        if (middle) card.style.opacity = String(Math.min(1, inner * 3));
        if (index === 3) {
          const reveal = String(Math.min(1, Math.max(0, (open - .29) * 15)));
          for (const child of Array.from(card.children)) (child as HTMLElement).style.opacity = reveal;
        }
      });
    }

    function onScroll() {
      if (pinned && !frame) frame = requestAnimationFrame(render);
    }

    const measure = () => {
      const height = grid.offsetHeight;
      const available = window.innerHeight - 80;
      if (!desktop.matches || available < height) {
        pinned = false;
        reset();
        return;
      }
      pinTop = Math.round(74 + (available - height) / 2);
      section.style.marginTop = "48px";
      section.style.paddingBlock = "0";
      section.style.height = height + Math.min(560, Math.max(300, window.innerHeight * .46)) + "px";
      grid.style.position = "sticky";
      grid.style.top = pinTop + "px";
      grid.style.isolation = "isolate";
      const step = (grid.getBoundingClientRect().width + parseFloat(getComputedStyle(grid).columnGap)) / cards.length;
      offsets = cards.map((card, index) => {
        card.style.zIndex = String([3, 1, 0, 2][index]);
        return ((cards.length - 1) / 2 - index) * step;
      });
      pinned = true;
      render();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    observer.observe(section);
    measure();
    desktop.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      reset();
    };
  }, []);

  return (
    <section ref={sectionRef} className="capability-highlights" aria-label="Our data capabilities">
      <ul ref={gridRef} className="capability-grid">
        {capabilities.map(capability => (
          <li className="capability-card" key={capability.title} style={{
            "--capability-color": capability.color,
          } as CSSProperties}>
            <div className="capability-icon"><CapabilityIcon kind={capability.icon}/></div>
            <h2><span>{capability.title}</span>{capability.description}</h2>
          </li>
        ))}
      </ul>
    </section>
  );
}
