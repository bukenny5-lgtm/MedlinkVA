import type { ClassDocument } from "../lib/sanity/types";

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
