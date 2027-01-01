"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { company } from "@/content/company";

const site = company.website;
const links = [
  { label: "AI Data Services", href: site + "/ai-data-services" },
  { label: "Services", href: site + "/services", menu: true },
  { label: "Process", href: site + "/process" },
  { label: "About", href: site + "/about", menu: true },
];
const compactLinks = [
  { label: "Capabilities", href: site + "/services" },
  { label: "Creative Studio", href: "https://services.teanbrisstudio.in" },
  { label: "Quality", href: site + "/process" },
  { label: "Projects", href: site + "/projects" },
  { label: "Company", href: site + "/about" },
  { label: "Partner portal", href: site + "/auth" },
];

function ThemeSwitch() {
  function toggle() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;
    try {
      localStorage.setItem("teanbris-theme", theme);
    } catch {
      // The switch still works when browser storage is disabled.
    }
  }

  return (
    <button type="button" className="theme-switch" onClick={toggle}>
      <span className="to-light">
        <span className="sr-only">Switch to light mode</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
        </svg>
      </span>
      <span className="to-dark">
        <span className="sr-only">Switch to dark mode</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>
        </svg>
      </span>
    </button>
  );
}

export function SiteHeader() {
  const announcement = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const banner = announcement.current;
    if (!banner) return;
    const observer = new IntersectionObserver(([entry]) => {
      setCompact(!entry.isIntersecting);
    });
    observer.observe(banner);
    function dismiss(event: PointerEvent) {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) {
        menu.current.open = false;
      }
    }
    document.addEventListener("pointerdown", dismiss);
    return () => {
      observer.disconnect();
      document.removeEventListener("pointerdown", dismiss);
    };
  }, []);

  const items: typeof links = compact ? compactLinks : links;
  const partner = <a className="button button-outline partner-button" href={site + "/auth?mode=register"}>Work With Us</a>;

  return (
    <>
      <div ref={announcement} className="announcement">
        Data Operations. Governance. Delivery. <a href={site + "/ai-data-services"}>Explore our capabilities <span aria-hidden="true">↗</span></a>
      </div>
      <header className={compact ? "site-header is-compact" : "site-header"}>
        <div className="nav-wrap">
          <Link className="brand" href="/" aria-label="Teanbris Studio home"><BrandLogo/></Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {items.map(link => (
              <a key={link.label} href={link.href}>
                {link.label}{link.menu && <span className="chevron" aria-hidden="true" />}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <ThemeSwitch/>
            {!compact && partner}
            <a className="button button-primary" href={site + "/contact"}>{compact ? "Talk to us" : "Request Plan"}</a>
          </div>
          <details ref={menu} className="mobile-nav" onKeyDown={event => {
            if (event.key === "Escape") {
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }
          }}>
            <summary aria-label="Navigation menu"><span /><span /><span /></summary>
            <nav aria-label="Mobile navigation">
              {items.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}
              {!compact && <a href={site + "/auth?mode=register"}>Work With Us</a>}
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
