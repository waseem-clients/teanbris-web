import { landingCapabilities } from "@/content/landing";
import type { CSSProperties } from "react";

const capabilities = landingCapabilities;

type CapabilityIcon = (typeof capabilities)[number]["icon"];

function CapabilityIcon({ kind }: { kind: CapabilityIcon }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "voice" && <><rect x="26" y="10" width="12" height="26" rx="6"/><path d="M20 29v3a12 12 0 0 0 24 0v-3M32 44v10m-8 0h16M13 24v12m-6-8v4m44-8v12m6-8v4"/><path d="M30 17h4m-4 5h4"/></>}
      {kind === "image" && <><rect x="14" y="12" width="38" height="32" rx="3"/><circle cx="25" cy="22" r="3"/><path d="m15 36 11-10 9 8 7-6 10 9M9 22 6 47l36 6 2-5"/></>}
      {kind === "text" && <><path d="M19 9h23l9 9v36H19Z"/><path d="M42 9v10h9M26 27h18M26 34h18M26 41h12M13 17H9v37h4"/><path d="m26 17 2 2 4-5"/></>}
      {kind === "multimodal" && <><rect x="5" y="10" width="23" height="19" rx="3"/><path d="m8 24 6-6 5 5 4-4 5 6"/><circle cx="12" cy="15" r="1"/><rect x="38" y="8" width="12" height="19" rx="6"/><path d="M34 20a10 10 0 0 0 20 0M44 30v5m-5 0h10"/><rect x="8" y="39" width="21" height="16" rx="3"/><path d="m17 43 6 4-6 4Z"/><path d="M38 43h17M38 49h17M38 55h11M32 29v7m-4-4h8"/></>}
    </svg>
  );
}

export function CapabilityHighlights() {
  return (
    <section className="capability-highlights" aria-label="Our data capabilities">
      <ul className="capability-grid">
        {capabilities.map(capability => (
          <li className="capability-card" key={capability.title} style={{ "--capability-color": capability.color } as CSSProperties}>
            <div className="capability-icon"><CapabilityIcon kind={capability.icon}/></div>
            <h2><span>{capability.title}</span>{capability.description}</h2>
          </li>
        ))}
      </ul>
    </section>
  );
}
