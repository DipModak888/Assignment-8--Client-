"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { CalendarPlus, HeartHandshake, ListChecks, LogOut, Menu, UserRound, X } from "lucide-react";
import Logo from "./Logo";
import Avatar from "./Avatar";
import ThemeToggle from "./ThemeToggle";
import { signOut, useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/upcoming-events", label: "Upcoming Events" },
];

const dashboardLinks = [
  { href: "/dashboard/create-event", label: "Create Event", icon: CalendarPlus },
  { href: "/dashboard/manage-events", label: "Manage Events", icon: ListChecks },
  { href: "/dashboard/joined-events", label: "Joined Events", icon: HeartHandshake },
  { href: "/dashboard/profile", label: "Profile", icon: UserRound },
];

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const user = session?.user;
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [syncedPathname, setSyncedPathname] = useState(pathname);
  const dropRef = useRef<HTMLDivElement>(null);

  if (pathname !== syncedPathname) {
    setSyncedPathname(pathname);
    setMenuOpen(false);
    setDropOpen(false);
  }

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDropOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  async function handleLogout() {
    await signOut();
    toast.success("You're signed out.");
    router.push("/");
    router.refresh();
  }

  const linkClass = (href: string) =>
    cn(
      "rounded-full px-4 py-2 text-sm font-medium transition hover:bg-muted",
      pathname === href && "bg-muted text-primary",
    );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {isPending ? (
            <div className="skeleton hidden size-9 rounded-full md:block" />
          ) : user ? (
            <div className="hidden items-center gap-2 md:flex">
              <div className="relative" ref={dropRef}>
                <button
                  type="button"
                  onClick={() => setDropOpen((o) => !o)}
                  aria-haspopup="menu"
                  aria-expanded={dropOpen}
                  className="group relative rounded-full ring-2 ring-transparent transition hover:ring-primary focus-visible:outline-none focus-visible:ring-primary"
                >
                  <Avatar name={user.name} image={user.image} />
                  {!dropOpen && (
                    <span className="pointer-events-none absolute right-0 top-full z-10 mt-2 whitespace-nowrap rounded-lg bg-foreground px-2.5 py-1 text-xs font-medium text-background opacity-0 transition group-hover:opacity-100">
                      {user.name}
                    </span>
                  )}
                </button>
                {dropOpen && (
                  <div role="menu" className="card absolute right-0 mt-2 w-56 p-1.5 shadow-lg">
                    <p className="truncate px-3 py-2 text-xs text-muted-foreground">{user.email}</p>
                    {dashboardLinks.map(({ href, label, icon: Icon }) => (
                      <Link key={href} href={href} role="menuitem" className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm hover:bg-muted">
                        <Icon className="size-4 text-primary" />
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <button type="button" onClick={handleLogout} className="btn btn-outline">
                <LogOut className="size-4" /> Logout
              </button>
            </div>
          ) : (
            <Link href="/signin" className="btn btn-primary hidden md:inline-flex">
              Login
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="grid size-9 place-items-center rounded-full border border-border bg-card md:hidden"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="container-page space-y-1 border-t border-border pb-4 pt-3 md:hidden" aria-label="Mobile">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className={cn(linkClass(l.href), "block")}>
              {l.label}
            </Link>
          ))}
          {user ? (
            <>
              <div className="flex items-center gap-3 px-4 pt-3">
                <Avatar name={user.name} image={user.image} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{user.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                </div>
              </div>
              {dashboardLinks.map(({ href, label, icon: Icon }) => (
                <Link key={href} href={href} className={cn(linkClass(href), "flex items-center gap-2.5")}>
                  <Icon className="size-4 text-primary" /> {label}
                </Link>
              ))}
              <button type="button" onClick={handleLogout} className="btn btn-outline mt-2 w-full">
                <LogOut className="size-4" /> Logout
              </button>
            </>
          ) : (
            <Link href="/signin" className="btn btn-primary mt-2 w-full">
              Login
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}