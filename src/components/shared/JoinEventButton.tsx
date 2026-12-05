"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Check, HandHeart, Loader2 } from "lucide-react";
import { useAuthApi } from "@/hooks/useAuthApi";

export default function JoinEventButton({ eventId, isPast }: { eventId: string; isPast?: boolean }) {
  const { user, isPending, call } = useAuthApi();
  const router = useRouter();
  const [joined, setJoined] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkedKey, setCheckedKey] = useState<string | null>(null);

  const currentKey = user ? `${user.id}:${eventId}` : null;
  const checking = !isPending && Boolean(currentKey && checkedKey !== currentKey);

  useEffect(() => {
    if (isPending || !user) return;
    let active = true;

    call<{ joined: boolean }>(`/events/${eventId}/join-status`)
      .then((r) => {
        if (!active) return;
        setJoined(r.joined);
        setCheckedKey(`${user.id}:${eventId}`);
      })
      .catch(() => {
        if (!active) return;
        setCheckedKey(`${user.id}:${eventId}`);
      });

    return () => {
      active = false;
    };
  }, [user, isPending, eventId, call]);

  async function toggle() {
    if (!user) {
      toast.error("Sign in to join this event.");
      router.push(`/signin?redirect=/upcoming-events/${eventId}`);
      return;
    }
    setLoading(true);
    try {
      await call(`/events/${eventId}/join`, { method: joined ? "DELETE" : "POST" });
      setJoined(!joined);
      toast.success(joined ? "You left this event." : "You're in! See it under Joined Events.");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update your spot.");
    } finally {
      setLoading(false);
    }
  }

  if (isPast) return <button disabled className="btn btn-outline w-full">This event has ended</button>;

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={loading || isPending || checking}
      className={`btn w-full ${joined ? "btn-outline" : "btn-accent"}`}
    >
      {loading || isPending || checking ? (
        <Loader2 className="size-4 animate-spin" />
      ) : joined ? (
        <Check className="size-4" />
      ) : (
        <HandHeart className="size-4" />
      )}
      {joined ? "Joined · Leave event" : "Join Event"}
    </button>
  );
}