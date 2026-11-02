import { landingHero } from "@/content/landing";
import { company } from "@/content/company";
import { HeroNetwork } from "@/components/hero-network";

export function Hero() {
  return <section className="hero" aria-labelledby="hero-heading">
    <div className="hero-gradient" aria-hidden="true"/><div className="hero-dots" aria-hidden="true"/>
    <div className="hero-copy">
      <h1 id="hero-heading"><span className="ai-word">AI</span> Data Collection<br className="desktop-break"/> &amp; Annotation</h1>
      <p>{landingHero.description}</p>
      <div className="hero-actions"><a className="button button-primary" href={`${company.website}/contact`}>{landingHero.action}</a></div>
    </div>
    <HeroNetwork/>
  </section>;
}

