export const careerDevelopmentProgramme = {
  id: "career-development-remote-roles",
  slug: "how-to-land-remote-roles-as-an-mva",
  title: "How to Land Remote Roles as an MVA",
  fullTitle: "How to Land Remote Roles as a Medical Virtual Assistant",
  description: "Standalone career development programme.",
  price: "$20",
  announcementPrice: "USD 20",
  duration: "4 weeks",
  trainingInclusions: [
    "Remote healthcare career opportunities",
    "Positioning yourself for remote MVA roles",
    "Career development guidance",
    "Training format: Live online sessions",
    "2-hour live session each week",
    "Total live training: 8 hours",
  ],
} as const;

export const careerDevelopmentIntakes = [
  {
    id: "january-2027",
    registrationUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdaidlozmWw1ZFNpRqxs9B15JgROR5g_7WFh4_figzDEwmKrg/viewform?usp=publish-editor",
    registrationDeadline: "2027-01-29T00:00:00+03:00",
    startDate: "2027-01-30",
    startDateTime: "2027-01-30T20:00:00+03:00",
    finalSessionDate: "2027-02-20",
    weeklySchedule: "Saturdays, 8:00 PM – 10:00 PM",
    timeZone: "East Africa Time (EAT, UTC+3)",
    deliveryFormat: "Live online sessions",
  },
] as const;

export const activeCareerDevelopmentIntakeId = "january-2027";
export const activeCareerDevelopmentIntake = careerDevelopmentIntakes.find(
  (intake) => intake.id === activeCareerDevelopmentIntakeId,
) ?? careerDevelopmentIntakes[0];

export function isCareerDevelopmentRegistrationOpen(now = new Date()) {
  return now.getTime() < new Date(activeCareerDevelopmentIntake.registrationDeadline).getTime();
}

export function careerDevelopmentRegistrationClosesLabel() {
  const lastRegistrationInstant = new Date(
    new Date(activeCareerDevelopmentIntake.registrationDeadline).getTime() - 1,
  );
  const date = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Kampala",
  }).format(lastRegistrationInstant);

  return `Registration closes: ${date}`;
}

export function isCareerDevelopmentIntakeComplete(now = new Date()) {
  return now.getTime() >= new Date(`${activeCareerDevelopmentIntake.finalSessionDate}T22:00:00+03:00`).getTime();
}
