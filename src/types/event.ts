export const EVENT_TYPES = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Food Distribution",
  "Health Camp",
  "Education",
  "Blood Donation",
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

export interface EventInput {
  title: string;
  description: string;
  type: EventType | "";
  thumbnail: string;
  location: string;
  eventDate: string; // YYYY-MM-DD
}

export interface EventItem extends Omit<EventInput, "type"> {
  _id: string;
  type: EventType;
  creatorEmail: string;
  creatorName: string;
  joinCount: number;
  createdAt: string;
  joinedAt?: string;
}
