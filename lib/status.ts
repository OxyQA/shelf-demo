// Shared by server and client code, so it must not import the database.
export const STATUSES = ["want_to_read", "reading", "read"] as const;
export type Status = (typeof STATUSES)[number];

export const STATUS_LABELS: Record<Status, string> = {
  want_to_read: "Want to read",
  reading: "Reading",
  read: "Read",
};

export interface Book {
  id: string;
  title: string;
  author: string;
  status: Status;
}

export function isStatus(value: unknown): value is Status {
  return typeof value === "string" && (STATUSES as readonly string[]).includes(value);
}
