"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import EventForm from "@/components/shared/EventForm";
import { useAuthApi } from "@/hooks/useAuthApi";
import type { EventInput } from "@/types/event";

export default function CreateEventPage() {
  const router = useRouter();
  const { call } = useAuthApi();

  async function handleCreate(values: EventInput) {
    await call("/events", { method: "POST", body: values });
    toast.success("Event created. It's now live.");
    router.push("/upcoming-events");
  }

  return (
    <div className="container-page section-pad">
      <div className="mx-auto max-w-2xl">
        <h1 className="section-title">Host an event</h1>
        <p className="section-sub">Tell volunteers what, where and when. Dates must be in the future.</p>
        <div className="card mt-8 p-6 sm:p-8">
          <EventForm submitLabel="Create event" onSubmit={handleCreate} />
        </div>
      </div>
    </div>
  );
}
