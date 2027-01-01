import { SiteFooter } from "@/components/site-footer";
import { ProjectCTA } from "@/components/project-cta";
import { FAQ } from "@/components/faq";
import { Projects } from "@/components/projects";
import { DataUseCases } from "@/components/data-use-cases";
import { OurExpertise } from "@/components/our-expertise";
import { KeyAdvantages } from "@/components/key-advantages";
import { OurProcess } from "@/components/our-process";
import { CapabilityHighlights } from "@/components/capability-highlights";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";

export default function Home() {
  return <><a href="#main-content" className="skip-link">Skip to content</a><SiteHeader/><main id="main-content"><Hero/><CapabilityHighlights/><KeyAdvantages/><OurExpertise/><DataUseCases/><OurProcess/><Projects/><FAQ/><ProjectCTA/></main><SiteFooter/></>;
}
