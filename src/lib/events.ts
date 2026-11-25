import { officialLaunchEvent } from "../content/officialLaunch";
import { groupTrainingEvents } from "../content/trainingEvents";
import { upcomingWebinarEvent } from "../content/webinar";
import { clientAssets } from "./assets";
import { sanityImageSrc } from "./sanity/image";
import type { EventDocument, SanityImageSource } from "./sanity/types";

export type EventStatus = "upcoming" | "live" | "past";

export type ResolvedEvent = {
  id: string;
  slug: string;
  path: string;
  title: string;
  shortDescription: string;
  description: string;
  coverImage?: SanityImageSource;
  localCoverImage?: string;
  startDateTime: string;
  endDateTime: string;
  timezone?: string;
  timeNote?: string;
  format?: string;
  registrationUrl?: string;
  ctaLabel?: string;
  active: boolean;
  featured: boolean;
  showOnHomepage: boolean;
  showInResources: boolean;
  registrationClosesAt?: string;
  displayOrder: number;
  eventType?: string;
  speaker?: string;
  status: EventStatus;
};

function calendarDate(value: string) {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return match ? Number(match[1]) * 10000 + Number(match[2]) * 100 + Number(match[3]) : NaN;
}

function localCalendarDate(value: Date) {
  return value.getFullYear() * 10000 + (value.getMonth() + 1) * 100 + value.getDate();
}

export function eventDateLabel(value: string) {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return value;
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
}

export function isCalendarDateOnOrAfterToday(value: string, now = new Date()) {
  const date = calendarDate(value);
  return Number.isFinite(date) && date >= localCalendarDate(now);
}

export function eventStatus(event: Pick<ResolvedEvent, "startDateTime" | "endDateTime">, now = new Date()) {
  const eventDate = calendarDate(event.startDateTime);
  const today = localCalendarDate(now);
  if (eventDate > today) return "upcoming" as const;
  if (eventDate < today) return "past" as const;
  const start = new Date(event.startDateTime).getTime();
  const end = new Date(event.endDateTime).getTime();
  const current = now.getTime();
  if (current < start) return "upcoming" as const;
  if (current <= end) return "live" as const;
  return "past" as const;
}

function fallbackEvent(event: typeof officialLaunchEvent | typeof upcomingWebinarEvent | typeof groupTrainingEvents[number]): ResolvedEvent {
  const isLaunch = event.id === officialLaunchEvent.id;
  return {
    id: event.id,
    slug: event.slug,
    path: event.path,
    title: event.title,
    shortDescription: event.description,
    description: event.detailDescription,
    localCoverImage: isLaunch ? clientAssets.officialLaunchCover : undefined,
    startDateTime: event.startTime,
    endDateTime: event.endTime,
    timezone: "Africa/Kampala",
    timeNote: "timeNote" in event ? event.timeNote : undefined,
    format: event.format,
    registrationUrl: event.registrationUrl,
    ctaLabel: event.ctaLabel,
    active: true,
    featured: true,
    showOnHomepage: true,
    showInResources: true,
    displayOrder: 0,
    eventType: isLaunch ? "launch" : event.id.startsWith("virtual-medical-assistant-training-") ? "training" : "webinar",
    speaker: isLaunch ? undefined : event.speaker,
    status: eventStatus({ startDateTime: event.startTime, endDateTime: event.endTime }),
  };
}

function fromSanity(record: EventDocument): ResolvedEvent {
  const event = {
    id: record._id,
    slug: record.slug.current,
    path: `/events/${record.slug.current}`,
    title: record.title,
    shortDescription: record.shortDescription,
    description: record.description || record.shortDescription,
    coverImage: record.coverImage,
    startDateTime: record.startDateTime,
    endDateTime: record.endDateTime,
    timezone: record.timezone,
    timeNote: record.timeNote,
    format: record.format,
    registrationUrl: record.registrationUrl,
    ctaLabel: record.ctaLabel,
    active: record.active !== false,
    featured: record.featured === true,
    showOnHomepage: record.showOnHomepage === true,
    showInResources: record.showInResources !== false,
    registrationClosesAt: record.registrationClosesAt,
    displayOrder: record.displayOrder ?? 0,
    eventType: record.eventType,
    speaker: record.speaker,
  } satisfies Omit<ResolvedEvent, "status" | "localCoverImage">;
  return { ...event, status: eventStatus(event) };
}

export function resolveEvents(records: EventDocument[] | undefined): ResolvedEvent[] {
  const sanityEvents = (records ?? []).filter((record) => record.active !== false).map(fromSanity);
  for (const fallback of [fallbackEvent(officialLaunchEvent), fallbackEvent(upcomingWebinarEvent), ...groupTrainingEvents.map(fallbackEvent)]) {
    if (!sanityEvents.some((event) => event.slug === fallback.slug)) sanityEvents.push(fallback);
  }
  return sanityEvents.sort((left, right) => left.displayOrder - right.displayOrder || new Date(left.startDateTime).getTime() - new Date(right.startDateTime).getTime());
}

export function resolveEvent(slug: string, records: EventDocument[] | undefined) {
  return resolveEvents(records).find((event) => event.slug === slug);
}

export function eventImage(event: ResolvedEvent, width = 1000) {
  return (event.coverImage ? sanityImageSrc(event.coverImage, { width }) : null) ?? event.localCoverImage;
}

export function registrationIsOpen(event: ResolvedEvent, now = new Date()) {
  const cutoff = event.registrationClosesAt || event.endDateTime;
  return Boolean(event.registrationUrl) && now.getTime() <= new Date(cutoff).getTime();
}

export function eligibleForHomepage(event: ResolvedEvent, now = new Date()) {
  return event.active && event.showOnHomepage && event.status !== "past" && now.getTime() <= new Date(event.endDateTime).getTime();
}

export function eligibleForResources(event: ResolvedEvent) {
  return event.active && event.showInResources && event.status !== "past";
}
