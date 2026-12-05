"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { CalendarPlus, Loader2, Pencil, Trash2, X } from "lucide-react";
import EventForm from "@/components/shared/EventForm";
import { useAuthApi } from "@/hooks/useAuthApi";
import { formatDate } from "@/lib/utils";
import type { EventInput, EventItem } from "@/types/event";

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/60 p-4" onMouseDown={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className="card my-8 w-full max-w-xl p-6" onMouseDown={(e) => e.stopPropagation()}>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1.5 hover:bg-muted"><X className="size-5" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function ManageEventsPage() {
  const { user, isPending, call } = useAuthApi();
  const [events, setEvents] = useState<EventItem[] | null>(null);
  const [editing, setEditing] = useState<EventItem | null>(null);
  const [deleting, setDeleting] = useState<EventItem | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (isPending || !user) return;
    call<EventItem[]>("/my-events")
      .then(setEvents)
      .catch((e) => {
        toast.error(e.message);
        setEvents([]);
      });
  }, [isPending, user, call]);

  async function handleUpdate(values: EventInput) {
    if (!editing) return;
    const updated = await call<EventItem>(`/events/${editing._id}`, { method: "PATCH", body: values });
    setEvents((list) => list?.map((e) => (e._id === editing._id ? { ...e, ...updated } : e)) ?? null);
    setEditing(null);
    toast.success("Event updated.");
  }

  async function handleDelete() {
    if (!deleting) return;
    setBusy(true);
    try {
      await call(`/events/${deleting._id}`, { method: "DELETE" });
      setEvents((list) => list?.filter((e) => e._id !== deleting._id) ?? null);
      toast.success("Event deleted.");
      setDeleting(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not delete the event.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container-page section-pad">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="section-title">Manage events</h1>
          <p className="section-sub">Edit or delete the events you created.</p>
        </div>
        <Link href="/dashboard/create-event" className="btn btn-primary self-start sm:self-auto"><CalendarPlus className="size-4" /> New event</Link>
      </div>

      <div className="mt-10 space-y-4">
        {!events ? (
          Array.from({ length: 3 }).map((_, i) => <div key={i} className="skeleton h-28 w-full rounded-2xl" />)
        ) : events.length === 0 ? (
          <div className="card flex flex-col items-center gap-3 p-12 text-center">
            <p className="font-semibold">You haven&apos;t created any events yet</p>
            <Link href="/dashboard/create-event" className="btn btn-primary">Host your first event</Link>
          </div>
        ) : (
          events.map((e) => (
            <article key={e._id} className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={e.thumbnail} alt="" className="aspect-[16/10] w-full rounded-xl object-cover sm:w-40" />
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-lg font-bold">{e.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{e.type} · {e.location}</p>
                <p className="text-sm text-muted-foreground">{formatDate(e.eventDate)} · {e.joinCount} joined</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setEditing(e)} className="btn btn-outline flex-1 sm:flex-none"><Pencil className="size-4" /> Edit</button>
                <button type="button" onClick={() => setDeleting(e)} className="btn btn-danger flex-1 sm:flex-none"><Trash2 className="size-4" /> Delete</button>
              </div>
            </article>
          ))
        )}
      </div>

      {editing && (
        <Modal title="Update event" onClose={() => setEditing(null)}>
          <EventForm
            initial={{ title: editing.title, description: editing.description, type: editing.type, thumbnail: editing.thumbnail, location: editing.location, eventDate: editing.eventDate }}
            submitLabel="Save changes"
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}

      {deleting && (
        <Modal title="Delete this event?" onClose={() => setDeleting(null)}>
          <p className="text-sm text-muted-foreground">&ldquo;{deleting.title}&rdquo; and everyone&apos;s sign-ups for it will be removed. This can&apos;t be undone.</p>
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => setDeleting(null)} className="btn btn-outline">Keep event</button>
            <button type="button" onClick={handleDelete} disabled={busy} className="btn btn-danger">
              {busy && <Loader2 className="size-4 animate-spin" />} Delete event
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
