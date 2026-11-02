"use client";

import { useEffect, useRef, useState } from "react";
import { company } from "@/content/company";

const principles = [
  { number: "01", title: "SOP-driven execution", description: "Clear instructions, defined ownership and controlled workflows keep every collection and annotation task consistent.", detail: "BUILT FOR CONSISTENCY", icon: "workflow" },
  { number: "02", title: "Human expertise, every step", description: "Calibrated reviewers bring context and judgment to your data, with clear escalation paths when a task needs a closer look.", detail: "PEOPLE BEHIND THE PIPELINE", icon: "people" },
  { number: "03", title: "Quality checked in layers", description: "Reviewer tiers, defect monitoring and acceptance gates help protect dataset quality before production handover.", detail: "VALIDATED BEFORE DELIVERY", icon: "quality" },
  { number: "04", title: "Delivery you can follow", description: "Managed batches, throughput reporting and traceable documentation keep you informed from project intake to final release.", detail: "VISIBILITY FROM START TO FINISH", icon: "delivery" },
] as const;

function PrincipleIcon({ kind }: { kind: (typeof principles)[number]["icon"] }) {
  return <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === "workflow" && <><rect x="3" y="3" width="9" height="9" rx="2"/><rect x="20" y="20" width="9" height="9" rx="2"/><path d="M12 7h10a3 3 0 0 1 3 3v10M7 12v10a3 3 0 0 0 3 3h10m-3-3 3 3-3 3m5-11 3 3 3-3"/></>}
    {kind === "people" && <><circle cx="13" cy="10" r="5"/><path d="M3 28v-3a10 10 0 0 1 20 0v3M22 6a5 5 0 0 1 0 9m4 5a9 9 0 0 1 3 7"/></>}
    {kind === "quality" && <><path d="m16 3 11 4v8c0 8-11 14-11 14S5 23 5 15V7Z"/><path d="m11 16 4 4 7-9"/></>}
    {kind === "delivery" && <><path d="m16 3 12 6v14l-12 6-12-6V9Zm0 12v14M4 9l12 6 12-6M10 6l12 6"/><path d="m21 20 2 2 4-4"/></>}
  </svg>;
}

export function WhyTeanbris() {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`why-teanbris${revealed ? " is-revealed" : ""}`} ref={sectionRef} aria-labelledby="why-title">
      <div className="why-ambient" aria-hidden="true"/>
      <div className="why-layout">
        <div className="why-intro">
          <p className="why-eyebrow"><span/> THE TEANBRIS APPROACH</p>
          <h2 id="why-title">Why<br/><span>Teanbris</span><br/>Studio<span className="why-question">?</span></h2>
          <p className="why-intro-description">Good AI starts with data you can depend on. We bring the people, process and quality controls to get it there.</p>
          <a className="why-link" href={`${company.website}/contact`}>Let’s discuss your project <span aria-hidden="true">↗</span></a>
        </div>
        <ul className="why-principles">
          {principles.map(principle => <li className="why-principle" key={principle.number}>
            <div className="why-principle-top"><span className="why-icon"><PrincipleIcon kind={principle.icon}/></span><span className="why-number">{principle.number}</span></div>
            <h3>{principle.title}</h3>
            <p>{principle.description}</p>
            <span className="why-detail">{principle.detail}</span>
          </li>)}
        </ul>
      </div>
      <div className="why-bottom-line" aria-hidden="true"/>
    </section>
  );
}
