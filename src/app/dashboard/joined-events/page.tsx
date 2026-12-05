"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { HeartHandshake } from "lucide-react";
import EventCard from "@/components/shared/EventCard";
import { EventGridSkeleton } from "@/components/shared/EventCardSkeleton";
import { useAuthApi } from "@/hooks/useAuthApi";
import type { EventItem } from "@/types/event";

export default function JoinedEventsPage() {
  const { user, isPending, call } = useAuthApi();
  const [events, setEvents] = useState<EventItem[] | null>(null);

  useEffect(() => {
    if (isPending || !user) return;
    call<EventItem[]>("/joined-events")
      .then(setEvents)
      .catch((e) => {
        toast.error(e.message);
        setEvents([]);
      });
  }, [isPending, user, call]);

  return (
    <div className="container-page section-pad">
      <h1 className="section-title">Joined events</h1>
      <p className="section-sub">Everything you&apos;ve signed up for, soonest first.</p>
      <div className="mt-10">
        {!events ? (
          <EventGridSkeleton count={3} />
        ) : events.length === 0 ? (
          <div className="card flex flex-col items-center gap-3 p-12 text-center">
            <HeartHandshake className="size-8 text-primary" />
            <p className="font-semibold">You haven&apos;t joined any events yet</p>
            <Link href="/upcoming-events" className="btn btn-primary">Find an event</Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((e) => <EventCard key={e._id} event={e} />)}
          </div>
        )}
      </div>
    </div>
  );
}
