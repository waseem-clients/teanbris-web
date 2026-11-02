"use client";

import { landingUseCases } from "@/content/landing";
import { useEffect, useRef } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { company } from "@/content/company";

const cases = landingUseCases;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function DataUseCases() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cards = [...section.querySelectorAll<HTMLElement>(".usecase-card")];
    const deck = section.querySelector<HTMLElement>(".usecase-deck")!;
    const left = section.querySelector<HTMLElement>(".usecase-heading-left")!;
    const right = section.querySelector<HTMLElement>(".usecase-heading-right")!;
    let frame = 0;
    let previousTime = 0;
    let visualTravel = -section.getBoundingClientRect().top;
    let leftShift = 0;
    let rightShift = 0;
    const measure = () => {
      const range = document.createRange();
      range.selectNodeContents(left.firstElementChild!);
      const textWidth = range.getBoundingClientRect().width;
      const center = deck.offsetLeft + deck.offsetWidth / 2;
      // Preserve a 32px opening gap between the actual words.
      leftShift = Math.max(0, center - 16 - textWidth - left.offsetLeft);
      rightShift = Math.min(0, center + 16 - right.offsetLeft);
    };
    const render = (time: number) => {
      frame = 0;
      const staticLayout = window.innerWidth < 768 || media.matches;
      const targetTravel = -section.getBoundingClientRect().top;
      const deltaTime = previousTime ? Math.min(64, time - previousTime) : 16;
      previousTime = time;
      // Frame-rate-independent scrub keeps wheel steps from snapping the reveal.
      visualTravel += (targetTravel - visualTravel) * (1 - Math.exp(-deltaTime / 115));
      if (Math.abs(targetTravel - visualTravel) < .02) visualTravel = targetTravel;
      const entrance = clamp((visualTravel + 130) / 360);
      const reveal = entrance * entrance * (3 - 2 * entrance);
      const second = clamp((visualTravel - 300) / 420);
      const third = clamp((visualTravel - window.innerHeight * 1.65) / 330);
      // Let the growing card mask the inner letters before the titles open out.
      const headingReveal = reveal * reveal;
      section.style.setProperty("--usecase-left-shift", `${leftShift * (1-headingReveal)}px`);
      section.style.setProperty("--usecase-right-shift", `${rightShift * (1-headingReveal)}px`);
      cards.forEach((card, index) => {
        const opacity = staticLayout ? 1 : [clamp(entrance * 3), second, third][index];
        const scale = staticLayout ? 1 : index === 0 ? reveal * (1 - .2 * second) : index === 1 ? 1 - .1 * third : 1;
        card.style.setProperty("--case-opacity", opacity.toFixed(4));
        card.style.setProperty("--case-scale", scale.toFixed(4));
        card.querySelector("a")?.setAttribute("tabindex", opacity > .95 ? "0" : "-1");
      });
      if (!staticLayout && visualTravel !== targetTravel) frame = requestAnimationFrame(render);
      else previousTime = 0;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
    const resize = () => { measure(); schedule(); };
    measure();
    schedule();
    void document.fonts.ready.then(() => { if (section.isConnected) resize(); });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    media.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      media.removeEventListener("change", schedule);
    };
  }, []);

  return <section className="data-usecases" id="ai-data-use-cases" ref={sectionRef} aria-labelledby="usecase-heading">
    <div className="usecase-stage">
      <div className="usecase-heading-wrap usecase-heading-left"><h2 id="usecase-heading">AI data use cases</h2></div>
      <div className="usecase-deck">{cases.map((item,index)=><article key={item.kind} className={`usecase-card usecase-card-${item.kind}`}>
        <div className="usecase-card-content">{index===1 ? <>
          <div className="usecase-vision-copy"><h3>{item.title}</h3><p>{item.description}</p></div>
          <a href={`${company.website}/contact`} className="usecase-project-link">Learn More</a>
        </> : <>
          <BrandLogo className="usecase-wordmark"/>
          <div className="usecase-card-copy"><div><span className="usecase-tag">{item.tag}</span></div><h3>{item.title}</h3><p>{item.description}</p><div className="usecase-link-row"><a href={`${company.website}/contact`} className="usecase-project-link">Learn More</a></div></div>
        </>}</div>
      </article>)}</div>
      <div className="usecase-heading-wrap usecase-heading-right"><p>Built for your AI</p></div>
    </div>
  </section>;
}

