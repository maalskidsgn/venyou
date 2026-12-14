import Image from "next/image";

export function Logo({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return <Image src="/brand/logo-white.svg" alt="VENYOU" width={807} height={247} priority className={`grain ${className}`} style={style} />;
}

// variant "accent" (Standard): offizielles Kreuz aus dem Branding, Gelb mit zwei weißen Teilstücken
export function Cross({ className = "", variant = "accent" }: { className?: string; variant?: "yellow" | "accent" }) {
  const src = variant === "accent" ? "/brand/cross-accent.svg" : "/brand/cross.svg";
  return <Image src={src} alt="" width={352} height={247} className={`grain ${className}`} />;
}
