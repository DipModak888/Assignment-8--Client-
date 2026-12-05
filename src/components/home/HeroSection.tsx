import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";

const tickets = [
  { title: "Winter Clothes Distribution", place: "Mirpur 10, Dhaka", date: "14 Jan", type: "Donation", rotate: "-rotate-3" },
  { title: "Blanket Distribution for the Needy", place: "Mohammadpur, Dhaka", date: "18 Jan", type: "Donation", rotate: "rotate-2 sm:translate-x-8" },
  { title: "Lakeside Tree Plantation", place: "Hatirjheel, Dhaka", date: "25 Jan", type: "Plantation", rotate: "-rotate-1" },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="container-page grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div>
          <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
            Your neighbourhood is already asking for a hand.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Sohay connects people who want to help with the drives, cleanups and plantations happening around them. Host one, join one, and keep track of every hour you gave.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/upcoming-events" className="btn btn-primary">Browse upcoming events</Link>
            <Link href="/dashboard/create-event" className="btn btn-outline">Host an event</Link>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-md flex-col gap-4 py-4" aria-hidden="true">
          {tickets.map((t) => (
            <div key={t.title} className={`card flex items-stretch overflow-hidden shadow-md ${t.rotate}`}>
              <div className="flex w-20 shrink-0 flex-col items-center justify-center bg-primary px-2 py-4 text-primary-foreground">
                <span className="font-display text-2xl font-bold leading-none">{t.date.split(" ")[0]}</span>
                <span className="text-xs font-medium">{t.date.split(" ")[1]}</span>
              </div>
              <div className="flex-1 border-l-2 border-dashed border-border p-4">
                <p className="font-display font-bold leading-snug">{t.title}</p>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="size-3.5 text-primary" />{t.place}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"><CalendarDays className="size-3.5 text-primary" />{t.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
