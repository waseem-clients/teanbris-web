import { company } from "@/content/company";
import { BrandLogo } from "./brand-logo";
import "./site-footer.css";

const site = company.website;
const copyrightYear = new Date().getFullYear();
const groups = [
  {
    title: "Explore",
    links: [
      ["Our expertise", "#our-expertise"],
      ["Use cases", "#ai-data-use-cases"],
      ["Our process", "#our-process"],
      ["Projects", "#projects"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", site + "/about"],
      ["Creative Studio", "https://services.teanbrisstudio.in"],
      ["FAQs", "#faq"],
      ["Contact us", site + "/contact"],
    ],
  },
  {
    title: "Partners",
    links: [
      ["Partner portal", site + "/auth"],
      ["Register", site + "/auth?mode=register"],
      ["Project listings", site + "/projects"],
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer id="footer" className="site-footer">
      <div className="footer-main">
        <div className="footer-contact">
          <a href="#top" aria-label="Teanbris Studio home"><BrandLogo/></a>
          <p>{company.location} · {company.coverage}</p>
          <a href={"mailto:" + company.email}>{company.email}</a>
          <a href={"tel:" + company.phone.replaceAll("-", "")}>{company.phone}</a>
          <a className="footer-social" href={company.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </div>
        {groups.map(group => (
          <nav key={group.title} aria-label={group.title}>
            <h2>{group.title}</h2>
            {group.links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
        ))}
      </div>
      <div className="footer-bottom">
        <small>© {copyrightYear} {company.name}</small>
        <a href={site + "/privacy"}>Privacy policy</a>
        <a href={site + "/terms"}>Terms of use</a>
        <a className="footer-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
