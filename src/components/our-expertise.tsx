"use client";

import { landingExpertise } from "@/content/landing";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { company } from "@/content/company";

const expertise = landingExpertise;

export function OurExpertise() {
  const [active, setActive] = useState(0);
  const [entered, setEntered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setEntered(true); observer.disconnect(); }
    }, { threshold: .12 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return <section id="our-expertise" ref={sectionRef} className={`our-expertise${entered ? " expertise-entered" : ""}`} aria-labelledby="expertise-heading">
    <div className="expertise-frame">
      <div className="expertise-heading-wrap"><div className="expertise-rule"><span>OUR EXPERTISE</span><i aria-hidden="true"/><i aria-hidden="true"/></div><h2 id="expertise-heading">Collection, annotation<br/>&amp; review</h2></div>
      <div className="expertise-panels">
        {expertise.map((service,index) => <article key={service.title} className={`expertise-panel${active === index ? " expertise-active" : ""}`} onMouseEnter={() => setActive(index)}>
          <div className="expertise-background" aria-hidden="true"><Image src={`/expertise/${service.image}`} fill alt="" sizes="(max-width: 767px) 100vw, 420px"/><span/></div>
          <button type="button" className="expertise-toggle" aria-expanded={active === index} aria-controls={`expertise-details-${index}`} onClick={() => setActive(index)} onFocus={() => setActive(index)}>
            <span className="expertise-number">00-{index + 1}</span><span className="expertise-service-title">{service.title}</span><span className="expertise-mobile-plus" aria-hidden="true">{active === index ? "−" : "+"}</span>
          </button>
          <div id={`expertise-details-${index}`} className="expertise-details" aria-hidden={active !== index}>
            <p>{service.description}</p><div className="expertise-includes"><span>INCLUDES</span><ul>{service.includes.map(item => <li key={item}>{item}</li>)}</ul></div>
          </div>
        </article>)}
        <aside className="expertise-invite"><BrandLogo className="expertise-wordmark"/><div><h3>Need enterprise<br/>data operations?</h3><a className="expertise-split-link expertise-split-light" href={`${company.website}/contact`}><span className="expertise-rolling"><span>Discuss Scope</span><span aria-hidden="true">Discuss Scope</span></span><span className="expertise-link-arrow" aria-hidden="true">↗</span></a></div></aside>
      </div>
      <div className="expertise-bottom"><a className="expertise-split-link expertise-split-dark" href={`${company.website}/contact`}><span className="expertise-rolling"><span>Request Data Services</span><span aria-hidden="true">Get started now</span></span><span className="expertise-link-arrow" aria-hidden="true">↗</span></a><ul className="expertise-proof"><li><strong>SOP-led</strong><span>Structured execution</span></li><li><strong>Governed</strong><span>Clear accountability</span></li><li><strong>Multi-layer</strong><span>Quality assurance</span></li></ul></div>
      <div className="expertise-light-streak" aria-hidden="true"><Image src="/expertise/light-streak.png" fill alt="" sizes="100vw"/></div>
    </div>
  </section>;
}

