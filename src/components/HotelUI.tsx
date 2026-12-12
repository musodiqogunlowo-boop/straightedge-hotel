import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="StraightEdge Hotel & Suites home">
      <span className="brand-mark" aria-hidden="true">S<span>E</span></span>
      <span className="brand-text">StraightEdge<span>Hotel &amp; Suites</span></span>
    </Link>
  );
}

export function ButtonLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return <Link href={href} className={`button${light ? " button-light" : ""}`}>{children}<ArrowUpRight aria-hidden="true" size={17} /></Link>;
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="text-link">{children}<ArrowRight aria-hidden="true" size={17} /></Link>;
}

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="page-intro">
      <div className="wrap">
        <p className="eyebrow"><span />{eyebrow}</p>
        <h1>{title}</h1>
        <p className="intro-copy">{description}</p>
      </div>
    </div>
  );
}

export function Photo({ src, alt, className = "", illustration = false, priority = false, sizes = "(max-width: 740px) 100vw, (max-width: 1050px) 50vw, 620px" }: {
  src: string; alt: string; className?: string; illustration?: boolean; priority?: boolean; sizes?: string;
}) {
  return (
    <figure className={`photo ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
      {illustration && <figcaption>Illustration photo · not a property photo</figcaption>}
    </figure>
  );
}
