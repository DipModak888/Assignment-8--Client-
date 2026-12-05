"use client";

import { useEffect, useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import Avatar from "@/components/shared/Avatar";
import { useAuthApi } from "@/hooks/useAuthApi";
import { authClient } from "@/lib/auth-client";
import { cn, isUrl } from "@/lib/utils";

export default function ProfilePage() {
  const { user, isPending, call } = useAuthApi();
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [syncedUserId, setSyncedUserId] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ name?: string; image?: string }>({});
  const [saving, setSaving] = useState(false);
  const [stats, setStats] = useState<{ created: number; joined: number } | null>(null);

  if (user && user.id !== syncedUserId) {
    setSyncedUserId(user.id);
    setName(user.name ?? "");
    setImage(user.image ?? "");
  }

  useEffect(() => {
    if (isPending || !user) return;
    call<{ created: number; joined: number }>("/profile/stats")
      .then(setStats)
      .catch(() => { });
  }, [isPending, user, call]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const found: typeof errors = {};
    if (name.trim().length < 2) found.name = "Enter your full name.";
    if (!isUrl(image.trim())) found.image = "Enter a valid photo URL starting with http or https.";
    setErrors(found);
    if (Object.keys(found).length) return toast.error("Please fix the highlighted fields.");

    setSaving(true);
    const { error } = await authClient.updateUser({ name: name.trim(), image: image.trim() });
    setSaving(false);
    if (error) return toast.error(error.message ?? "Could not update your profile.");
    toast.success("Profile updated.");
  }

  return (
    <div className="container-page section-pad">
      <div className="mx-auto max-w-2xl">
        <h1 className="section-title">Your profile</h1>

        <div className="card mt-8 flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:text-left">
          {isPending ? (
            <div className="skeleton size-20 rounded-full" />
          ) : (
            <Avatar name={user?.name} image={user?.image} className="size-20 text-2xl" />
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-xl font-bold">{user?.name ?? "…"}</p>
            <p className="truncate text-sm text-muted-foreground">{user?.email}</p>
          </div>
          <div className="flex gap-6">
            <div>
              <p className="font-display text-2xl font-bold text-primary">{stats?.created ?? "–"}</p>
              <p className="text-xs text-muted-foreground">Hosted</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-primary">{stats?.joined ?? "–"}</p>
              <p className="text-xs text-muted-foreground">Joined</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="card mt-6 space-y-5 p-6 sm:p-8">
          <div>
            <label htmlFor="name" className="label">Name</label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={cn("input", errors.name && "input-error")}
            />
            {errors.name && <p className="field-error">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="image" className="label">Profile photo URL</label>
            <input
              id="image"
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className={cn("input", errors.image && "input-error")}
            />
            {errors.image && <p className="field-error">{errors.image}</p>}
          </div>
          <div className="flex justify-end">
            <button type="submit" disabled={saving} className="btn btn-primary">
              {saving && <Loader2 className="size-4 animate-spin" />} Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}