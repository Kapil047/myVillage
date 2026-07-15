import {
  upcomingEvents,
  pastEvents,
  type Event,
} from "@/app/helper/eventsData";

const STORAGE_KEY = "mdv_events";

/** Seed data from static file (used on first load) */
function getSeedData(): Event[] {
  return [
    ...upcomingEvents.map((e) => ({ ...e, isPast: false })),
    ...pastEvents.map((e) => ({ ...e, isPast: true })),
  ];
}

/** Read all events from localStorage (seeds on first call) */
export function getStoredEvents(): Event[] {
  if (typeof window === "undefined") return getSeedData();

  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const seed = getSeedData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }
  try {
    return JSON.parse(raw) as Event[];
  } catch {
    return getSeedData();
  }
}

/** Save all events to localStorage */
export function saveAllEvents(events: Event[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

/** Add or update a single event */
export function upsertEvent(event: Event): Event[] {
  const events = getStoredEvents();
  const idx = events.findIndex((e) => e.id === event.id);
  if (idx >= 0) {
    events[idx] = event;
  } else {
    events.push(event);
  }
  saveAllEvents(events);
  return events;
}

/** Delete an event by id */
export function deleteStoredEvent(id: number): Event[] {
  const events = getStoredEvents().filter((e) => e.id !== id);
  saveAllEvents(events);
  return events;
}

/** Reset to seed data */
export function resetToDefaults(): Event[] {
  const seed = getSeedData();
  saveAllEvents(seed);
  return seed;
}

/** Generate a unique numeric id */
export function generateId(): number {
  const events = getStoredEvents();
  return events.length > 0 ? Math.max(...events.map((e) => e.id)) + 1 : 1;
}

/** Auto-generate a slug from a title */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
