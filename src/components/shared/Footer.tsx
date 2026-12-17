"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { LogoMark } from "./Logo";

const emptySubscribe = () => () => { };

function useCurrentYear() {
  return useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );
}

function XIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function FacebookIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.7V22h3.3z" />
    </svg>
  );
}

function InstagramIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5h3.38V8.5zM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94zM20.44 13.02c0-2.74-1.46-4.01-3.41-4.01-1.57 0-2.28.86-2.67 1.47V8.5h-3.38c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.27-.66.87-1.35 1.89-1.35 1.33 0 1.87 1.02 1.87 2.51V19.5h3.38v-6.48z" />
    </svg>
  );
}

function GitHubIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

const socials = [
  { label: "X", href: "https://x.com", icon: <XIcon /> },
  { label: "Facebook", href: "https://facebook.com", icon: <FacebookIcon /> },
  { label: "Instagram", href: "https://instagram.com", icon: <InstagramIcon /> },
  { label: "LinkedIn", href: "https://linkedin.com", icon: <LinkedInIcon /> },
  { label: "GitHub", href: "https://github.com", icon: <GitHubIcon /> },
];

export default function Footer() {
  const year = useCurrentYear();

  return (
    <footer className="mt-auto bg-[#0b3d39] text-[#e6f1ef]">
      <div className="h-1.5 bg-accent" />
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2">
            <LogoMark className="size-10" />
            <span className="font-display text-3xl font-bold">sohay</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#b7d3cf]">
            Small acts, shared care. Find a drive near you, show up, and see the difference your neighbourhood makes.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid size-9 place-items-center rounded-full border border-white/20 transition hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-base font-semibold">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#b7d3cf]">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/upcoming-events" className="hover:text-white">Upcoming events</Link></li>
            <li><Link href="/dashboard/create-event" className="hover:text-white">Host an event</Link></li>
            <li><Link href="/dashboard/joined-events" className="hover:text-white">Events I joined</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-base font-semibold">Ways to help</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#b7d3cf]">
            <li>Winter clothes drives</li>
            <li>Blanket distribution</li>
            <li>Tree plantation</li>
            <li>Neighbourhood cleanups</li>
          </ul>
        </div>

        <div>
          <h3 className="text-base font-semibold">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-[#b7d3cf]">
            <li className="flex gap-2.5"><MapPin className="mt-0.5 size-4 shrink-0 text-accent" /> House 12, Road 4, Mirpur 10, Dhaka 1216</li>
            <li className="flex gap-2.5"><Phone className="size-4 shrink-0 text-accent" /> +880 1700 000 000</li>
            <li className="flex gap-2.5"><Mail className="size-4 shrink-0 text-accent" /> hello@sohay.app</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-[#b7d3cf] sm:flex-row">
          <p>©️ {year} Sohay. Built for communities across Bangladesh.</p>
          <p className="flex items-center gap-4">
            <span>Privacy</span>
            <span>Terms</span>
          </p>
        </div>
      </div>
    </footer>
  );
}