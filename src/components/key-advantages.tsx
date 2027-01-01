"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { landingAdvantages } from "@/content/landing";
import { company } from "@/content/company";

const advantages = landingAdvantages;

export function KeyAdvantages() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const render = () => {
      frame = 0;
      const box = section.getBoundingClientRect();
      const stage = section.querySelector<HTMLElement>(".advantages-stage");
      if (!stage) return;
      const range = Math.max(1, box.height - stage.offsetHeight);
      const progress = media.matches ? 1 : Math.min(1, Math.max(0, -box.top / range));
      const clamp = (value: number) => Math.min(1, Math.max(0, value));
      const drop = clamp(progress / .4);
      const descent = drop * drop * (3 - 2 * drop);
      // Finish the downward move before introducing the surrounding cards.
      const reveal = clamp((progress - .42) / .16);
      const spread = clamp((progress - .48) / .47);
      const scale = clamp((progress - .34) / .54);
      section.style.setProperty("--advantages-progress", progress.toFixed(4));
      section.style.setProperty("--advantages-drop", descent.toFixed(4));
      section.style.setProperty("--advantages-scale", scale.toFixed(4));
      section.style.setProperty("--advantages-reveal", reveal.toFixed(4));
      section.style.setProperty("--advantages-intro", Math.max(0, 1 - progress * 2.6).toFixed(4));
      section.style.setProperty("--advantages-spread", spread.toFixed(4));
    };
    const update = () => { if (!frame) frame = window.requestAnimationFrame(render); };
    render();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    media.addEventListener("change", update);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      media.removeEventListener("change", update);
    };
  }, []);

  return (
    <section className="key-advantages" id="key-advantages" ref={sectionRef} aria-labelledby="advantages-heading">
      <div className="advantages-frame">
        <div className="advantages-stage">
          <div className="advantages-intro">
            <h2 id="advantages-heading">Controlled execution. Quality-checked delivery.</h2>
            <p>We support AI teams with documented workflows, clear governance and validation checkpoints from intake to final delivery.</p>
          </div>
          <div className="advantages-list">
            <p className="advantages-label">OUR OPERATING MODEL</p>
            <ul>{advantages.map(item => <li key={item}><span aria-hidden="true">➤</span>{item}</li>)}</ul>
            <p className="advantages-credit">Teanbris Studio · Data operations & delivery</p>
          </div>
          <div className="advantages-fan" aria-hidden="true">
            <div className="advantages-fan-card advantages-fan-outer-left"><Image src="/advantages/orb.webp" alt="" fill sizes="(max-width: 767px) 150px, 300px"/></div>
            <div className="advantages-fan-card advantages-fan-inner-left"><Image src="/advantages/texture.jpg" alt="" fill sizes="(max-width: 767px) 150px, 300px"/><div className="advantages-card-overlay"><span className="advantages-mini-brand"><Image src="/brand/teanbris-logo.png" alt="" width={28} height={28}/>Teanbris</span><strong>SOP-led</strong><span>Structured workflows.<br/>Consistent execution.</span></div></div>
            <div className="advantages-fan-card advantages-fan-inner-right"><Image src="/advantages/robot.jpg" alt="" fill sizes="(max-width: 767px) 150px, 300px"/></div>
            <div className="advantages-fan-card advantages-fan-outer-right"><Image src="/advantages/blue.jpg" alt="" fill sizes="(max-width: 767px) 150px, 300px"/><div className="advantages-card-overlay"><strong>Multi-layer<br/>QA</strong><span>Quality checked<br/>before handover.</span></div></div>
          </div>
          <div className="advantages-contact-card">
            <div className="advantages-portrait"><Image src="/advantages/portrait.webp" alt="" fill sizes="(max-width: 767px) 300px, 420px"/><div className="advantages-portrait-caption"><strong>Share your requirements</strong><span>Scope, volume and timelines</span></div></div>
            <a className="advantages-call" href={`${company.website}/contact`}><span className="advantages-call-text"><span>Request delivery plan</span><span aria-hidden="true">Request delivery plan</span></span><span className="advantages-call-arrow" aria-hidden="true"><span>↗</span><span>↗</span></span></a>
          </div>
          <div className="advantages-closing"><p>Data operations.<br/>Governance. Delivery.</p><span>DELHI, INDIA · SERVING GLOBALLY</span><a href={`${company.website}/about`}>Learn more about us <span aria-hidden="true">↗</span></a></div>
        </div>
      </div>
    </section>
  );
}


