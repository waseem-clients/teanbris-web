import Image from "next/image";

export function BrandLogo({ className = "" }: { className?: string }) {
  return <span className={`teanbris-brand ${className}`}><Image src="/brand/teanbris-logo.png" alt="" width={48} height={48}/><span>Teanbris<span>Studio</span></span></span>;
}
