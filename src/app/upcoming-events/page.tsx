"use client";

import { useEffect, useState } from "react";
import { CalendarX, Search } from "lucide-react";
import EventCard from "@/components/shared/EventCard";
import { EventGridSkeleton } from "@/components/shared/EventCardSkeleton";
import { api } from "@/lib/utils";
import { EVENT_TYPES, type EventItem } from "@/types/event";

export default function UpcomingEventsPage() {
  const [events, setEvents] = useState<EventItem[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const t = setTimeout(() => {
      if (!active) return;
      setLoading(true);
      setFailed(false);

      const qs = new URLSearchParams();
      if (search.trim()) qs.set("search", search.trim());
      if (type) qs.set("type", type);

      api<EventItem[]>(`/events?${qs}`)
        .then((data) => {
          if (!active) return;
          setEvents(data);
          setLoading(false);
        })
        .catch(() => {
          if (!active) return;
          setFailed(true);
          setLoading(false);
        });
    }, 300);

    return () => {
      active = false;
      clearTimeout(t);
    };
  }, [search, type]);

  return (
    <div className="container-page section-pad">
      <h1 className="section-title">Upcoming events</h1>
      <p className="section-sub">Every event from today onward. Past events are removed automatically.</p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <label htmlFor="search" className="sr-only">Search events</label>
          <input
            id="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or area"
            className="input pl-11"
          />
        </div>
        <label htmlFor="type-filter" className="sr-only">Event type</label>
        <select
          id="type-filter"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="input sm:w-56"
        >
          <option value="">All event types</option>
          {EVENT_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="mt-10">
        {failed ? (
          <p className="card p-8 text-center text-muted-foreground">
            We couldn&apos;t reach the server. Check your connection and try again.
          </p>
        ) : loading || !events ? (
          <EventGridSkeleton />
        ) : events.length === 0 ? (
          <div className="card flex flex-col items-center gap-2 p-12 text-center">
            <CalendarX className="size-8 text-primary" />
            <p className="font-semibold">No events match your search</p>
            <p className="text-sm text-muted-foreground">Try a different area or clear the filter.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((e) => (
              <EventCard key={e._id} event={e} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}