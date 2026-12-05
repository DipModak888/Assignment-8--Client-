import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin, UserRound, Users } from "lucide-react";
import JoinEventButton from "@/components/shared/JoinEventButton";
import { API_URL, formatDate } from "@/lib/utils";
import type { EventItem } from "@/types/event";

async function getEvent(id: string): Promise<EventItem | null> {
  try {
    const res = await fetch(`${API_URL}/events/${id}`, { cache: "no-store" });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error("Server error");
    return res.json();
  } catch {
    throw new Error("We couldn't load this event. Please try again.");
  }
}

export default async function EventDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) notFound();

  const isPast = new Date(`${event.eventDate}T23:59:59`) < new Date();

  return (
    <div className="container-page section-pad">
      <Link href="/upcoming-events" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary">
        <ArrowLeft className="size-4" /> All events
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={event.thumbnail} alt={event.title} className="aspect-[16/9] w-full rounded-2xl object-cover" />
          <span className="mt-6 inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">{event.type}</span>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{event.title}</h1>
          <p className="mt-6 whitespace-pre-line leading-relaxed text-muted-foreground">{event.description}</p>
        </div>

        <aside className="card h-fit space-y-5 p-6 lg:sticky lg:top-24">
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3"><CalendarDays className="size-5 shrink-0 text-primary" /><span><span className="block text-xs text-muted-foreground">Date</span>{formatDate(event.eventDate)}</span></li>
            <li className="flex gap-3"><MapPin className="size-5 shrink-0 text-primary" /><span><span className="block text-xs text-muted-foreground">Location</span>{event.location}</span></li>
            <li className="flex gap-3"><Users className="size-5 shrink-0 text-primary" /><span><span className="block text-xs text-muted-foreground">Volunteers</span>{event.joinCount} joined</span></li>
            <li className="flex gap-3"><UserRound className="size-5 shrink-0 text-primary" /><span><span className="block text-xs text-muted-foreground">Hosted by</span>{event.creatorName || event.creatorEmail}</span></li>
          </ul>
          <JoinEventButton eventId={event._id} isPast={isPast} />
          <p className="text-center text-xs text-muted-foreground">You need to be logged in to join.</p>
        </aside>
      </div>
    </div>
  );
}
