"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { company } from "@/content/company";

const steps = [
  { title: "Collect", description: "Source voice, image, text and multimodal data through structured collection plans tailored to your project.", icon: "collect" },
  { title: "Annotate", description: "Turn raw data into consistent labels with documented schemas, clear SOPs and calibrated reviewers.", icon: "annotate" },
  { title: "Validate", description: "Check every delivery through layered QA, defect monitoring and defined acceptance criteria.", icon: "validate" },
  { title: "Deliver", description: "Receive model-ready datasets with traceable documentation and support for your next iteration.", icon: "deliver" },
] as const;

function StepIcon({ kind }: { kind: (typeof steps)[number]["icon"] }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === "collect" && <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></>}
    {kind === "annotate" && <><path d="m14 5 5 5M4 20l5-1L20 8a3.5 3.5 0 0 0-5-5L4 14Z"/><path d="m4 14 5 5"/></>}
    {kind === "validate" && <><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z"/><path d="m8 12 3 3 5-6"/></>}
    {kind === "deliver" && <><path d="m13 2-9 12h7l-1 8 10-13h-8Z"/></>}
  </svg>;
}

export function DeliveryWorkflow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive(current => (current + 1) % steps.length), 3200);
    return () => window.clearInterval(timer);
  }, [visible, paused, active]);

  return (
    <section className="delivery-workflow" aria-labelledby="workflow-title" ref={sectionRef}>
      <div className="workflow-layout">
        <div className="workflow-copy">
          <h2 id="workflow-title">Dataset quality and<br className="workflow-heading-break"/> delivery built in</h2>
          <p>From collection to final handover, Teanbris Studio brings structured workflows, human expertise and multi-layer quality checks to your AI training data.</p>
          <div className="workflow-actions"><a className="button button-primary" href={`${company.website}/contact`}>Get started</a><a className="button button-outline" href={`${company.website}/process`}>Explore our delivery process</a></div>
        </div>
        <div className="workflow-panel" style={{ "--active-step": active } as CSSProperties} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
          <div className="workflow-rail" aria-hidden="true"><span className="workflow-travelling-glow"/></div>
          <ol className="workflow-steps">
            {steps.map((step, index) => <li key={step.title} className={`workflow-step${index === active ? " is-active" : ""}`}>
              <button type="button" className="workflow-step-button" onClick={() => setActive(index)} aria-pressed={index === active}>
                <span className="workflow-step-number">{index + 1}</span>
                <span className="workflow-step-icon"><StepIcon kind={step.icon}/></span>
                <span className="workflow-step-copy"><span className="workflow-step-title">{step.title}</span><span className="workflow-step-description">{step.description}</span></span>
              </button>
            </li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}
