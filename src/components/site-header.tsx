import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { company } from "@/content/company";

const links = [
  { label: "AI Data Services", path: "/ai-data-services" },
  { label: "Services", path: "/services", menu: true },
  { label: "Process", path: "/process" },
  { label: "About", path: "/about", menu: true },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="announcement">Data Operations. Governance. Delivery. <a href={`${company.website}/ai-data-services`}>Explore our capabilities <span aria-hidden="true">↗</span></a></div>
      <div className="nav-wrap">
        <Link className="brand" href="/" aria-label="Teanbris Studio home"><BrandLogo/></Link>
        <nav className="desktop-nav" aria-label="Main navigation">{links.map(link => <a key={link.label} href={`${company.website}${link.path}`}>{link.label}{link.menu && <span className="chevron" aria-hidden="true" />}</a>)}</nav>
        <div className="nav-actions"><a className="button button-outline partner-button" href={`${company.website}/auth?mode=register`}>Work With Us</a><a className="button button-primary" href={`${company.website}/contact`}>Request Plan</a></div>
        <details className="mobile-nav"><summary aria-label="Open navigation"><span /><span /><span /></summary><nav aria-label="Mobile navigation">{links.map(link => <a key={link.label} href={`${company.website}${link.path}`}>{link.label}</a>)}<a href={`${company.website}/auth?mode=register`}>Work With Us</a></nav></details>
      </div>
    </header>
  );
}

