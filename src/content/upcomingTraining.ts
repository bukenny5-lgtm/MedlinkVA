import type { ClassDocument } from "../lib/sanity/types";
import { activeCareerDevelopmentIntake, careerDevelopmentProgramme, careerDevelopmentRegistrationClosesLabel } from "./careerDevelopment";

export const upcomingTrainingDate = "2027-01-16";

export const fallbackUpcomingTraining: ClassDocument = {
  _id: "fallback-upcoming-training-2027-01-16",
  title: "Virtual Medical Assistant Training",
  shortDescription: "A practical MedLink VA group training opportunity for learners building healthcare administrative and Virtual Medical Assistant skills.",
  startDate: upcomingTrainingDate,
  status: "upcoming",
  programmeType: "programme",
  featured: true,
  callToActionLabel: "View Training",
};

export const fallbackCareerDevelopmentTraining: ClassDocument = {
  _id: `fallback-${careerDevelopmentProgramme.slug}`,
  title: careerDevelopmentProgramme.fullTitle,
  shortDescription: "Join our four-week live online career development programme and prepare for opportunities in remote healthcare.",
  slug: { current: careerDevelopmentProgramme.slug },
  startDate: activeCareerDevelopmentIntake.startDate,
  endDate: `${activeCareerDevelopmentIntake.finalSessionDate}T22:00:00+03:00`,
  duration: careerDevelopmentProgramme.duration,
  priceLabel: careerDevelopmentProgramme.announcementPrice,
  deliveryFormat: [
    careerDevelopmentRegistrationClosesLabel(),
    activeCareerDevelopmentIntake.weeklySchedule,
    activeCareerDevelopmentIntake.timeZone,
    activeCareerDevelopmentIntake.deliveryFormat,
  ],
  registrationDeadline: activeCareerDevelopmentIntake.registrationDeadline,
  registrationUrl: activeCareerDevelopmentIntake.registrationUrl,
  callToActionLabel: "Register Now",
  status: "enrolling",
  programmeType: "programme",
  featured: true,
};

export const masterclassWebinar = {
  id: "mva-remote-roles-masterclass-2027-01-16",
  slug: "mva-remote-roles-masterclass-2027-01-16",
  title: "How to Land Remote Roles as a Medical Virtual Assistant",
  shortDescription: "Discover how to position your skills, explore remote healthcare career opportunities and prepare for employment as a Medical Virtual Assistant.",
  startDateTime: "2027-01-16T20:00:00+03:00",
  endDateTime: "2027-01-16T22:00:00+03:00",
  timezone: "Africa/Kampala — East Africa Time (EAT, UTC+3)",
  sessionTime: "8:00 PM – 10:00 PM",
  deliveryFormat: "Live online masterclass",
  duration: "2 hours",
  registrationUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdQ6Mhbs5R4uB8-nzjTr7an4oQDs8IRDjMUW2ArCFM4kR0CrQ/viewform?usp=publish-editor",
  registrationClosesAt: "2027-01-16T20:00:00+03:00",
  participationFeeLabel: "Free",
} as const;

export function isMasterclassWebinarPast(now = new Date(), endDate: string = masterclassWebinar.endDateTime) {
  return now.getTime() >= new Date(endDate).getTime();
}

export function isMasterclassRegistrationOpen(now = new Date()) {
  return now.getTime() < new Date(masterclassWebinar.registrationClosesAt).getTime();
}

export function isMasterclassWebinarInProgress(now = new Date()) {
  const time = now.getTime();
  return time >= new Date(masterclassWebinar.startDateTime).getTime() && time <= new Date(masterclassWebinar.endDateTime).getTime();
}

export const fallbackMasterclassWebinar: ClassDocument = {
  _id: `fallback-${masterclassWebinar.id}`,
  title: masterclassWebinar.title,
  shortDescription: masterclassWebinar.shortDescription,
  slug: { current: masterclassWebinar.slug },
  startDate: masterclassWebinar.startDateTime.slice(0, 10),
  endDate: masterclassWebinar.endDateTime,
  duration: masterclassWebinar.duration,
  priceLabel: masterclassWebinar.participationFeeLabel,
  deliveryFormat: [
    `Session time: ${masterclassWebinar.sessionTime}`,
    `Time zone: ${masterclassWebinar.timezone}`,
    `Delivery format: ${masterclassWebinar.deliveryFormat}`,
  ],
  registrationUrl: masterclassWebinar.registrationUrl,
  registrationDeadline: masterclassWebinar.registrationClosesAt,
  callToActionLabel: masterclassWebinar.registrationUrl ? "Register Now" : "Ask About This Session",
  status: "upcoming",
  programmeType: "webinar",
  featured: true,
};
