import Link from "next/link";
import { CalendarDays, MapPin, Users } from "lucide-react";
import type { EventItem } from "@/types/event";
import { formatDate } from "@/lib/utils";

export default function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="card flex h-full w-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={event.thumbnail}
          alt={event.title}
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
        <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
          {event.type}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 min-h-[3.25rem] text-lg font-bold leading-snug">
          {event.title}
        </h3>

        <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <MapPin className="size-4 shrink-0 text-primary" />
            <span className="line-clamp-1 min-w-0 flex-1">{event.location}</span>
          </li>
          <li className="flex items-center gap-2">
            <CalendarDays className="size-4 shrink-0 text-primary" />
            <span className="line-clamp-1">{formatDate(event.eventDate)}</span>
          </li>
          <li className="flex items-center gap-2">
            <Users className="size-4 shrink-0 text-primary" />
            <span className="line-clamp-1">
              {event.joinCount} {event.joinCount === 1 ? "person" : "people"} joined
            </span>
          </li>
        </ul>

        <Link
          href={`/upcoming-events/${event._id}`}
          className="btn btn-primary mt-5 inline-flex h-10 w-full items-center justify-center py-2 text-sm font-medium hover:"
        >
          View Event
        </Link>
      </div>
    </article>
  );
}