"use client";

import { landingProcess } from "@/content/landing";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const stages = landingProcess;
const words = ["SCOPE CONTROL", "SOP DESIGN", "PRODUCTION", "VALIDATION"];

export function OurProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const [typing, setTyping] = useState(words[0]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .05 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let word = 0;
    let length = words[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (deleting) {
        length--;
        setTyping(words[word].slice(0, length));
        if (length === 0) { deleting = false; word = (word + 1) % words.length; }
        timer = setTimeout(tick, length === 0 ? 250 : 45);
      } else {
        length++;
        setTyping(words[word].slice(0, length));
        if (length === words[word].length) { deleting = true; timer = setTimeout(tick, 1600); }
        else timer = setTimeout(tick, 90);
      }
    };
    timer = setTimeout(tick, 1600);
    return () => clearTimeout(timer);
  }, [visible]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const render = () => {
      frame = 0;
      const cards = section.querySelectorAll<HTMLElement>(".process-card-track");
      const grid = section.querySelector<HTMLElement>(".process-cards");
      if (!grid) return;
      const mobile = window.innerWidth < 768;
      const stickyTop = window.innerWidth <= 1100 ? 190 : 270;
      const distance = Math.max(180, Math.min(240, window.innerHeight * .3));
      const sequence = (stickyTop - grid.getBoundingClientRect().top) / distance;
      const clamp = (value: number) => Math.min(1, Math.max(0, value));
      cards.forEach((track, index) => {
        // Incoming cards scale .2 -> 1 while the previous card crossfades out.
        // One timeline staggers all four steps, including cards in the same row.
        const incoming = clamp(sequence - index + 1);
        const outgoing = index === cards.length - 1 ? 0 : clamp(sequence - index);
        const motion = media.matches || mobile ? 1 : incoming;
        const opacity = media.matches || mobile ? 1 : incoming * (1 - outgoing);
        track.style.setProperty("--process-scale", (.2 + motion * .8).toFixed(4));
        track.style.setProperty("--process-opacity", opacity.toFixed(4));
        track.style.setProperty("--process-shift", "0px");
      });    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(render); };
    render();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", schedule);
    };
  }, []);

  return <section className="our-process" id="our-process" aria-labelledby="process-heading" ref={sectionRef}>
    <div className="process-frame">
      <div className="process-heading-wrap"><div className="process-rule"><span>OUR PROCESS</span><i aria-hidden="true"/><i aria-hidden="true"/></div><h2 id="process-heading">A controlled delivery pipeline<span className="process-typed" aria-hidden="true">{typing}<span className="process-cursor">|</span></span><span className="process-sr-only">: intake and scope control, SOP and workflow design, production execution, validation and delivery.</span></h2></div>
      <ol className="process-cards">{stages.map((stage,index) => <li className="process-card-track" key={stage.title}><article className="process-card">
        <div className="process-image"><Image src={`/process/${stage.image}`} fill sizes="(max-width: 767px) 90vw, 320px" alt=""/></div>
        <div className="process-card-content"><div><h3>{stage.title}</h3><p>{stage.description}</p></div><ul>{stage.items.map(item => <li key={item}><span aria-hidden="true">›</span>{item}</li>)}</ul><p className="process-phase">{stage.phase}</p><span className="process-step-number" aria-hidden="true">0{index + 1}</span></div>
      </article></li>)}</ol>
    </div>
  </section>;
}

