"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarX } from "lucide-react";
import EventCard from "@/components/shared/EventCard";
import { EventGridSkeleton } from "@/components/shared/EventCardSkeleton";
import { api } from "@/lib/utils";
import type { EventItem } from "@/types/event";

export default function RecentEventsSection() {
  const [events, setEvents] = useState<EventItem[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    api<EventItem[]>("/events?limit=6").then(setEvents).catch(() => setFailed(true));
  }, []);

  return (
    <section className="section-pad border-y border-border bg-secondary/40">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="section-title">Happening soon</h2>
            <p className="section-sub">The next six events on the calendar, soonest first.</p>
          </div>
          <Link href="/upcoming-events" className="btn btn-outline self-start sm:self-auto">See all events</Link>
        </div>

        <div className="mt-10">
          {failed ? (
            <p className="card p-8 text-center text-muted-foreground">We couldn&apos;t load events right now. Refresh the page to try again.</p>
          ) : !events ? (
            <EventGridSkeleton />
          ) : events.length === 0 ? (
            <div className="card flex flex-col items-center gap-3 p-10 text-center">
              <CalendarX className="size-8 text-primary" />
              <p className="font-semibold">No upcoming events yet</p>
              <Link href="/dashboard/create-event" className="btn btn-primary">Host the first one</Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((e) => <EventCard key={e._id} event={e} />)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
