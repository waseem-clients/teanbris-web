import { company } from "@/content/company";
import "./project-cta.css";

function SignalLines() {
  return (
    <svg className="cta-signals" viewBox="0 0 1420 420" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor">
      <g id="cta-wave">
        {Array.from({ length: 32 }, (_, i) => (
          <path key={i} d={`M-10 ${56 + i * 7} C165 ${372 - i * 10} 210 ${58 + i * 12} 455 ${375 + i * 2}`}/>
        ))}
      </g>
      <use href="#cta-wave" transform="translate(1420 420) rotate(180)"/>
    </svg>
  );
}

export function ProjectCTA() {
  return (
    <section id="start-project" className="project-cta" aria-labelledby="cta-heading">
      <SignalLines/>
      <h2 id="cta-heading">Start your <span>AI data project</span></h2>
      <p>Tell us what data you need, how much and by when. We’ll help you plan the first batch.</p>
      <a className="button button-primary" href={company.website + "/contact"}>
        Share your project brief
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <path d="M3 10h14m-6-6 6 6-6 6"/>
        </svg>
      </a>
    </section>
  );
}
