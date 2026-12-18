"use client";

import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { EVENT_TYPES, type EventInput } from "@/types/event";
import { ApiError, cn, isUrl, tomorrowISO } from "@/lib/utils";

type Errors = Partial<Record<keyof EventInput, string>>;

const empty: EventInput = {
  title: "",
  description: "",
  type: "",
  thumbnail: "",
  location: "",
  eventDate: "",
};

function validate(v: EventInput, keepDate?: string): Errors {
  const e: Errors = {};
  if (v.title.trim().length < 5) e.title = "Title must be at least 5 characters.";
  if (v.description.trim().length < 20) e.description = "Describe the event in at least 20 characters.";
  if (!v.type) e.type = "Choose an event type.";
  if (!isUrl(v.thumbnail.trim())) e.thumbnail = "Enter a valid image URL starting with http or https.";
  if (v.location.trim().length < 3) e.location = "Enter where the event takes place.";
  if (!v.eventDate) e.eventDate = "Pick the event date.";
  else if (v.eventDate < tomorrowISO() && v.eventDate !== keepDate) {
    e.eventDate = "Event date must be in the future.";
  }
  return e;
}

interface Props {
  initial?: EventInput;
  submitLabel: string;
  onSubmit: (values: EventInput) => Promise<void>;
  onCancel?: () => void;
}

export default function EventForm({ initial, submitLabel, onSubmit, onCancel }: Props) {
  const [values, setValues] = useState<EventInput>(initial ?? empty);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);

  const set = (key: keyof EventInput, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(values, initial?.eventDate);
    setErrors(found);
    if (Object.keys(found).length) {
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setSaving(true);
    try {
      await onSubmit({
        ...values,
        title: values.title.trim(),
        description: values.description.trim(),
        location: values.location.trim(),
        thumbnail: values.thumbnail.trim(),
      });
    } catch (err) {
      if (err instanceof ApiError && err.errors) setErrors(err.errors as Errors);
      toast.error(err instanceof Error ? err.message : "Could not save the event.");
    } finally {
      setSaving(false);
    }
  }

  const field = (key: keyof EventInput) => cn("input", errors[key] && "input-error");

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="title" className="label">Event title</label>
        <input
          id="title"
          className={field("title")}
          value={values.title}
          onChange={(e) => set("title", e.target.value)}
          placeholder="Winter Clothes Distribution"
        />
        {errors.title && <p className="field-error">{errors.title}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="type" className="label">Event type</label>
          <select
            id="type"
            className={field("type")}
            value={values.type}
            onChange={(e) => set("type", e.target.value)}
          >
            <option value="">Select a type</option>
            {EVENT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.type && <p className="field-error">{errors.type}</p>}
        </div>
        <div>
          <label htmlFor="eventDate" className="label">Event date</label>
          <input
            id="eventDate"
            type="date"
            className={field("eventDate")}
            value={values.eventDate}
            onChange={(e) => set("eventDate", e.target.value)}
          />
          {errors.eventDate && <p className="field-error">{errors.eventDate}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="location" className="label">Location</label>
        <input
          id="location"
          className={field("location")}
          value={values.location}
          onChange={(e) => set("location", e.target.value)}
          placeholder="Mirpur 10, Dhaka"
        />
        {errors.location && <p className="field-error">{errors.location}</p>}
      </div>

      <div>
        <label htmlFor="thumbnail" className="label">Thumbnail image URL</label>
        <input
          id="thumbnail"
          type="url"
          className={field("thumbnail")}
          value={values.thumbnail}
          onChange={(e) => set("thumbnail", e.target.value)}
          placeholder="https://..."
        />
        {errors.thumbnail && <p className="field-error">{errors.thumbnail}</p>}
        {isUrl(values.thumbnail) && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={values.thumbnail}
            alt="Thumbnail preview"
            className="mt-3 aspect-[16/7] w-full rounded-xl object-cover"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        )}
      </div>

      <div>
        <label htmlFor="description" className="label">Description</label>
        <textarea
          id="description"
          rows={5}
          className={field("description")}
          value={values.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="What will volunteers do, what should they bring, and where do they meet?"
        />
        {errors.description && <p className="field-error">{errors.description}</p>}
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn btn-outline">
            Cancel
          </button>
        )}
        <button type="submit" disabled={saving} className="btn btn-primary">
          {saving && <Loader2 className="size-4 animate-spin" />} {submitLabel}
        </button>
      </div>
    </form>
  );
}