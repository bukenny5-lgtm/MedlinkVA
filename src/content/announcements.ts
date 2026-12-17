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
    actionLabel: "Register Now",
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

      return { ...resolved, statusLabel: started ? "In progress" : undefined };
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
