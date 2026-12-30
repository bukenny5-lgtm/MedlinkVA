import { activeCareerDevelopmentIntake, careerDevelopmentProgramme, careerDevelopmentRegistrationClosesLabel } from "./careerDevelopment";
import { groupTrainingEvents } from "./trainingEvents";
import { masterclassWebinar } from "./upcomingTraining";

export type AnnouncementActionType = "internal" | "external";

export type AnnouncementDefinition = {
  id: string;
  category: "masterclass" | "training" | "programme";
  title: string;
  message: string;
  priority: number;
  enabled: boolean;
  publishFrom?: string;
  startsAt: string;
  expiresAt: string;
  registrationClosesAt?: string;
  actionLabel?: string;
  mobileActionLabel?: string;
  actionUrl?: string;
  actionType?: AnnouncementActionType;
  relatedEventId?: string;
  removeActionAtStart?: boolean;
  progressMessage?: string;
  closedMessage?: string;
  closedActionLabel?: string;
  closedActionUrl?: string;
  closedActionType?: AnnouncementActionType;
};

export type ActiveAnnouncement = AnnouncementDefinition & {
  actionLabel?: string;
  actionUrl?: string;
  actionType?: AnnouncementActionType;
  statusLabel?: string;
  mobileMessage?: string;
};

const virtualAssistantTraining = groupTrainingEvents.find(
  (event) => event.id === "virtual-medical-assistant-training-2027-01-16",
)!;

function formatEastAfricaDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Kampala",
  }).format(new Date(value));
}

function formatCompactEastAfricaDate(value: string, includeYear = true) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    ...(includeYear ? { year: "numeric" } : {}),
    timeZone: "Africa/Kampala",
  }).format(new Date(value));
}

function formatCompactRegistrationDeadline(value: string) {
  const lastRegistrationInstant = new Date(new Date(value).getTime() - 1);
  return formatCompactEastAfricaDate(lastRegistrationInstant.toISOString());
}

function finalRegistrationDate() {
  return careerDevelopmentRegistrationClosesLabel().replace("Registration closes: ", "");
}

export const learningAnnouncements: readonly AnnouncementDefinition[] = [
  {
    id: masterclassWebinar.id,
    category: "masterclass",
    title: "Free Masterclass Webinar",
    message: `How to Land Remote Roles as an MVA — ${formatEastAfricaDate(masterclassWebinar.startDateTime)}, ${masterclassWebinar.sessionTime} EAT.`,
    priority: 10,
    enabled: true,
    startsAt: masterclassWebinar.startDateTime,
    expiresAt: masterclassWebinar.endDateTime,
    registrationClosesAt: masterclassWebinar.registrationClosesAt,
    actionLabel: "Register Now",
    actionUrl: masterclassWebinar.registrationUrl,
    actionType: "external",
    relatedEventId: masterclassWebinar.id,
    removeActionAtStart: true,
    progressMessage: "The free masterclass is now in progress.",
  },
  {
    id: virtualAssistantTraining.id,
    category: "training",
    title: virtualAssistantTraining.title,
    message: `Upcoming training — ${formatEastAfricaDate(virtualAssistantTraining.startTime)}.`,
    priority: 20,
    enabled: true,
    startsAt: virtualAssistantTraining.startTime,
    expiresAt: virtualAssistantTraining.endTime,
    actionLabel: "View Training",
    actionUrl: virtualAssistantTraining.path,
    actionType: "internal",
    relatedEventId: virtualAssistantTraining.id,
  },
  {
    id: activeCareerDevelopmentIntake.id,
    category: "programme",
    title: "Career Development Programme",
    message: `How to Land Remote Roles as an MVA — ${careerDevelopmentProgramme.price}, ${careerDevelopmentProgramme.duration}. Starts ${formatEastAfricaDate(activeCareerDevelopmentIntake.startDateTime)}. Register by ${finalRegistrationDate()}.`,
    priority: 10,
    enabled: true,
    startsAt: activeCareerDevelopmentIntake.startDateTime,
    expiresAt: activeCareerDevelopmentIntake.startDateTime,
    registrationClosesAt: activeCareerDevelopmentIntake.registrationDeadline,
    actionLabel: "Enrol & Pay",
    mobileActionLabel: "Enrol",
    actionUrl: activeCareerDevelopmentIntake.registrationUrl,
    actionType: "external",
    relatedEventId: activeCareerDevelopmentIntake.id,
    closedMessage: `How to Land Remote Roles as an MVA — ${careerDevelopmentProgramme.price}, ${careerDevelopmentProgramme.duration}. Starts ${formatEastAfricaDate(activeCareerDevelopmentIntake.startDateTime)}. Registration closed.`,
    closedActionLabel: "View Programme",
    closedActionUrl: "/classes#programmes",
    closedActionType: "internal",
  },
];

export function getActiveAnnouncements(now = new Date()): ActiveAnnouncement[] {
  const current = now.getTime();

  return learningAnnouncements
    .filter((announcement) => {
      const publicationStart = announcement.publishFrom ? new Date(announcement.publishFrom).getTime() : Number.NEGATIVE_INFINITY;
      const expiration = new Date(announcement.expiresAt).getTime();
      return announcement.enabled && current >= publicationStart && current < expiration;
    })
    .map((announcement) => {
      const started = current >= new Date(announcement.startsAt).getTime();
      const registrationClosed = announcement.registrationClosesAt
        ? current >= new Date(announcement.registrationClosesAt).getTime()
        : false;
      let resolved: ActiveAnnouncement = { ...announcement };

      if (registrationClosed) {
        resolved = {
          ...resolved,
          message: announcement.closedMessage ?? announcement.progressMessage ?? announcement.message,
          actionLabel: announcement.closedActionLabel,
          actionUrl: announcement.closedActionUrl,
          actionType: announcement.closedActionType,
        };
      }

      if (started && announcement.removeActionAtStart) {
        resolved = {
          ...resolved,
          message: announcement.progressMessage ?? resolved.message,
          actionLabel: undefined,
          actionUrl: undefined,
          actionType: undefined,
        };
      }

      const mobileMessage = announcement.category === "masterclass"
        ? started
          ? "Free masterclass in progress."
          : `Land Remote MVA Roles · ${formatCompactEastAfricaDate(masterclassWebinar.startDateTime)} · ${masterclassWebinar.sessionTime.replaceAll(":00", "").replace(/(\d{1,2}) PM – (\d{1,2}) PM/, "$1–$2 PM")} EAT`
        : announcement.category === "training"
          ? formatCompactEastAfricaDate(virtualAssistantTraining.startTime)
          : `Remote MVA Career Programme · ${careerDevelopmentProgramme.price} · Starts ${formatCompactEastAfricaDate(activeCareerDevelopmentIntake.startDateTime, false)} · ${registrationClosed ? "Registration closed" : `Register by ${formatCompactRegistrationDeadline(activeCareerDevelopmentIntake.registrationDeadline)}`}`;

      return { ...resolved, statusLabel: started ? "In progress" : undefined, mobileMessage };
    })
    .sort((left, right) => {
      const dateOrder = left.startsAt.slice(0, 10).localeCompare(right.startsAt.slice(0, 10));
      return dateOrder || left.priority - right.priority || left.id.localeCompare(right.id);
    });
}

export function getAnnouncementLifecycleBoundaries() {
  return learningAnnouncements.flatMap((announcement) => [
    announcement.publishFrom,
    announcement.startsAt,
    announcement.registrationClosesAt,
    announcement.expiresAt,
  ]).filter((value): value is string => Boolean(value));
}
