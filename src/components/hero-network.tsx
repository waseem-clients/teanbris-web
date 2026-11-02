import type { CSSProperties } from "react";

type DataKind = "voice" | "image" | "text" | "video";
const nodes: { kind: DataKind; label: string; x: number; y: number; color: string; path: string }[] = [
  { kind: "voice", label: "VOICE DATA", x: 148, y: 95, color: "#6f9ce2", path: "M148 95H350Q366 95 381 104L590 225" },
  { kind: "image", label: "IMAGE DATA", x: 280, y: 335, color: "#6f9ce2", path: "M280 335H366Q382 335 398 325L590 225" },
  { kind: "text", label: "TEXT DATA", x: 1005, y: 85, color: "#6f9ce2", path: "M1005 85H849Q833 85 819 94L610 225" },
  { kind: "video", label: "VIDEO DATA", x: 1080, y: 270, color: "#6f9ce2", path: "M1080 270H964Q948 270 935 262L816 193Q800 184 784 193L610 225" },
];

function SourceIcon({ kind }: { kind: DataKind }) {
  return <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {kind === "voice" && <><rect x="-4" y="-11" width="8" height="15" rx="4"/><path d="M-9-2v2a9 9 0 0 0 18 0v-2M0 9v5m-5 0h10"/></>}
    {kind === "image" && <><rect x="-12" y="-9" width="24" height="19" rx="3"/><circle cx="-5" cy="-3" r="2"/><path d="m-11 6 7-6 6 5 5-4 5 5"/></>}
    {kind === "text" && <><path d="M-9-10H9M0-10v21M-5 11H5M-9-10v4M9-10v4"/></>}
    {kind === "video" && <><rect x="-13" y="-8" width="18" height="17" rx="3"/><path d="m5-4 8-4V9L5 5"/></>}
  </g>;
}

export function HeroNetwork() {
  return <div className="hero-network"><svg viewBox="0 0 1200 455" role="img" aria-labelledby="network-title network-description">
    <title id="network-title">Teanbris data orchestration network</title><desc id="network-description">Voice, image, text and video signals travel along angled connections into the Teanbris quality-check hub, then become AI-ready datasets.</desc>
    <defs>
      <linearGradient id="tn-surface" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#243347"/><stop offset="1" stopColor="#182331"/></linearGradient>
      <linearGradient id="tn-cube-top" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#182331"/><stop offset=".5" stopColor="#182331"/><stop offset="1" stopColor="#243347"/></linearGradient>
      <linearGradient id="tn-cube-left" x2="1" y2="1"><stop stopColor="#182331"/><stop offset="1" stopColor="#182331"/></linearGradient>
      <linearGradient id="tn-cube-right" x2="1" y2="1"><stop stopColor="#182331"/><stop offset="1" stopColor="#182331"/></linearGradient>
      <radialGradient id="tn-aura"><stop stopColor="#2c3b50" stopOpacity=".42"/><stop offset="1" stopColor="#243347" stopOpacity="0"/></radialGradient>
      <radialGradient id="tn-floor-mask"><stop stopColor="white"/><stop offset="1" stopColor="black"/></radialGradient>
      <mask id="tn-grid-mask"><ellipse cx="615" cy="246" rx="530" ry="215" fill="url(#tn-floor-mask)"/></mask>
      <filter id="tn-shadow" x="-60%" y="-70%" width="220%" height="260%"><feDropShadow dx="0" dy="9" stdDeviation="10" floodColor="#c0d7f7" floodOpacity=".12"/></filter>
      <filter id="tn-light"><feGaussianBlur stdDeviation="4"/></filter>
    </defs>
    <ellipse cx="605" cy="235" rx="310" ry="175" fill="url(#tn-aura)"/>
    <g stroke="#182331" strokeWidth=".8" opacity=".7" mask="url(#tn-grid-mask)">
      {Array.from({length:20},(_,i)=><path key={`a${i}`} d={`M${i*65-300} 40l720 416`}/>)}
      {Array.from({length:20},(_,i)=><path key={`b${i}`} d={`M${i*65+100} 40L${i*65-620} 456`}/>)}
    </g>
    <g fill="none" stroke="#182331" strokeWidth="1.4">{nodes.map(n=><path id={`tn-path-${n.kind}`} key={n.kind} d={n.path}/>)}<path id="tn-output" d="M600 245 729 320Q745 330 761 330H895"/><path d="M600 260v50m-27-66v50m54-50v50" strokeDasharray="3 5" stroke="#2c3b50"/></g>
    <g className="network-signals">{nodes.map((n,i)=><g key={n.kind} fill={n.color} opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.05;0.95;1" dur={`${4.5+i*.4}s`} begin={`${i*.8}s`} repeatCount="indefinite"/><circle r="8" opacity=".28" filter="url(#tn-light)"/><ellipse rx="7" ry="2.3"/><circle r="2" fill="#fff"/><animateMotion dur={`${4.5+i*.4}s`} begin={`${i*.8}s`} repeatCount="indefinite" rotate="auto"><mpath href={`#tn-path-${n.kind}`}/></animateMotion></g>)}<g fill="#9ec5ff" opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.05;0.95;1" dur="3.5s" begin="2s" repeatCount="indefinite"/><ellipse rx="7" ry="2.3"/><animateMotion dur="3.5s" begin="2s" repeatCount="indefinite" rotate="auto"><mpath href="#tn-output"/></animateMotion></g></g>
    {nodes.map((n,i)=><g key={n.kind} transform={`translate(${n.x} ${n.y})`} style={{"--node-delay":`${i*-.7}s`} as CSSProperties}>
      <ellipse cy="12" rx="43" ry="24" fill="#182331" opacity=".7"/>
      <g className="network-source"><ellipse cy="5" rx="42" ry="24" fill="#182331" stroke="#182331"/><ellipse rx="42" ry="24" fill="#152031" stroke="#182331"/><ellipse cy="-1" rx="29" ry="17" fill={n.color} fillOpacity=".1"/><g color={n.color} transform="translate(0 -2) scale(.85 .65)"><SourceIcon kind={n.kind}/></g></g>
      <text y="48" textAnchor="middle" fill="#9ec5ff" fontSize="10" fontFamily="Satoshi,Arial" letterSpacing="1.8">{n.label}</text>
    </g>)}
    <ellipse cx="600" cy="277" rx="110" ry="40" fill="#6f9ce2" opacity=".09"/>
    <g filter="url(#tn-shadow)"><path d="m455 225 145-84 145 84v22l-145 84-145-84Z" fill="#182331" stroke="#182331"/><path d="m455 225 145-84 145 84-145 84Z" fill="url(#tn-surface)" stroke="#fff"/><path d="m477 224 123-71 123 71-123 71Z" fill="none" stroke="#182331"/><path d="M600 309v22" stroke="#182331"/></g>
    <g className="network-hub"><g filter="url(#tn-shadow)"><path d="m545 152 55 32v-66l-55-32Z" fill="url(#tn-cube-left)" stroke="#2c3b50"/><path d="m600 184 55-32V86l-55 32Z" fill="url(#tn-cube-right)" stroke="#2c3b50"/><path d="m545 86 55-32 55 32-55 32Z" fill="url(#tn-cube-top)" stroke="#7195c5"/><path d="m553 86 47-27 47 27-47 27Z" fill="none" stroke="#182331"/><image href="/brand/teanbris-logo.png" x="579" y="59" width="42" height="42"/><path d="m614 145 7 7 13-19" fill="none" stroke="#9ec5ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></g></g>
    <text x="600" y="240" textAnchor="middle" fill="#c0d7f7" fontSize="15" fontWeight="700" fontFamily="Satoshi,Arial" letterSpacing="1">TEANBRIS</text><text x="600" y="258" textAnchor="middle" fill="#9ec5ff" fontSize="9" fontFamily="Satoshi,Arial" letterSpacing="2">QUALITY CHECK HUB</text>
    <g transform="translate(844 327)" filter="url(#tn-shadow)"><rect width="240" height="94" rx="13" fill="#152031" stroke="#182331"/><rect x="15" y="17" width="28" height="28" rx="8" fill="#182331"/><path d="m23 31 5 5 9-12" fill="none" stroke="#9ec5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><text x="55" y="32" fill="#c0d7f7" fontSize="12" fontWeight="700" fontFamily="Satoshi,Arial">AI-READY DATASET</text><text x="55" y="49" fill="#9ec5ff" fontSize="10" fontFamily="Satoshi,Arial">Collected. Annotated. Validated.</text><rect x="16" y="67" width="112" height="4" rx="2" fill="#182331"/><rect x="137" y="67" width="83" height="4" rx="2" fill="#182331"/><circle className="network-ready-light" cx="218" cy="27" r="3" fill="#6f9ce2"/></g>
  </svg></div>;
}

