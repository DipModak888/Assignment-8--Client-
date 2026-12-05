import Link from "next/link";

/** Map pin with two cupped hands holding a leaf: local, hands-on, growing. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M24 2C14.6 2 7 9.4 7 18.6 7 31 24 46 24 46s17-15 17-27.4C41 9.4 33.4 2 24 2z"
        fill="var(--primary)"
      />
      <path d="M24 12c5.5 1 8 5 7.4 9.6-4.6.4-8-1.8-7.4-9.6z" fill="var(--accent)" />
      <path
        d="M13.5 21.5c1 5 5.2 8 10.5 8s9.500-3 10.500-8"
        fill="none"
        stroke="var(--primary-foreground)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2 ${className}`} aria-label="Sohay home">
      <LogoMark />
      <span className="font-display text-2xl font-bold tracking-tight">sohay</span>
    </Link>
  );
}
