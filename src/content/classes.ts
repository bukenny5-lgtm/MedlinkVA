import { activeCareerDevelopmentIntake, careerDevelopmentProgramme } from "./careerDevelopment";

export const FOUNDATIONS_PROGRAMME_ID = "foundations";
export const FOUNDATIONS_PROGRAMME_PATH = `/classes#programme-${FOUNDATIONS_PROGRAMME_ID}`;

type TrainingTier = {
  name: string;
  price: string;
  duration: string;
  description: string;
  delivery: readonly string[];
  badge?: string;
  trainingMode: "group" | "one-on-one" | "other";
  paymentUrl?: string;
  paymentCtaLabel?: string;
  ctaLabel?: string;
  registrationUrl?: string;
  registrationDeadline?: string;
};

export const classesContent = {
  hero: {
    eyebrow: "Virtual Medical Assistant Training",
    title: "Build practical skills for real healthcare support work",
    description:
      "MedLink VA helps aspiring and developing Virtual Medical Assistants build the administrative, communication, and workflow skills they need to work confidently in remote healthcare support roles. Training focuses on practical situations learners are likely to meet in day-to-day work, not just theory.",
    actions: [
      { label: "Explore Programmes", to: "#programmes", variant: "primary" as const },
      { label: "Book a Consultation", to: "/book-consultation", variant: "secondary" as const },
    ],
  },
  emptyState: {
    title: "No classes are scheduled right now.",
    description:
      "Contact us to ask about upcoming training and the right next step for your learning goals.",
  },
  whyTrain: [
    {
      title: "Practical healthcare workflows",
      description:
        "Learn how common healthcare administrative tasks fit together, from scheduling and patient communication to referrals, documentation, and follow-up.",
    },
    {
      title: "Guided learning pathways",
      description:
      "Follow a structured learning path with clear progression, practical exercises, and guidance that helps you understand what to work on next.",
    },
    {
      title: "Responsible working habits",
      description:
        "Build the communication, privacy awareness, reliability, and professional judgement expected when supporting healthcare teams remotely.",
    },
  ],
  introduction: [],
  tiers: [{
      name: "Foundations",
      price: "$15",
      duration: "8 weeks",
      description: "Foundations of Medical VA Role",
      delivery: [
        "Topics / inclusions:",
        "Foundations of the Medical VA Role",
        "Legal Compliance and Data Privacy",
        "Navigating Healthcare Digital Tools",
        "Scheduling and Appointment Setting",
        "Patient Coordination and Communication",
        "Telehealth Risks",
        "Healthcare Digital Workflow",
        "Career Readiness",
        "Training format: Group Training",
        "1-hour live session each week",
      ],
      badge: "Group session",
      trainingMode: "group" as const,
      paymentUrl: "https://selar.com/8772p6865p",
      paymentCtaLabel: "Enrol & Pay",
    },
    {
      name: "Guided Path",
      price: "$25",
      duration: "10 weeks",
      description: "Includes everything in the $15 plan, plus:",
      delivery: [
        "Guided Steps on How to Land Remote Roles",
        "Building Your MVA Business",
        "Career Readiness",
        "Training format: 2 hours of contact/training each week",
      ],
      badge: undefined,
      trainingMode: "one-on-one" as const,
      paymentUrl: "https://selar.com/6v251m6hjh",
      paymentCtaLabel: "Enrol & Pay",
      ctaLabel: "Enquire About This Programme",
    },
    {
      name: "Full VMA Bootcamp",
      price: "$50",
      duration: "12 weeks",
      description: "Includes everything in the $25 plan, plus:",
      delivery: [
        "Language of Medicine",
        "Starting Out in the Remote Health Workspace",
        "Specialty Spotlight",
        "Training format: 4 hours each week",
      ],
      badge: "Most Popular",
      trainingMode: "one-on-one" as const,
      paymentUrl: "https://selar.com/974p74994j",
      paymentCtaLabel: "Enrol & Pay",
      ctaLabel: "Enquire About This Programme",
    },
    {
      name: "Career Launchpad",
      price: "$100",
      duration: "14–16 weeks",
      description: "Includes everything in the $50 plan, plus:",
      delivery: [
        "Client Acquisition Strategies",
        "Ongoing One-on-One Support and Mentorship",
        "Training format: 4 hours each week",
      ],
      badge: undefined,
      trainingMode: "one-on-one" as const,
      paymentUrl: "https://selar.com/x96v7d86z6",
      paymentCtaLabel: "Enrol & Pay",
      ctaLabel: "Enquire About This Programme",
    },
    {
      name: "Team Training",
      trainingMode: "other" as const,
      price: "$300 – $500",
      duration: "Scope & duration by agreement",
      description: "Custom training for clinic VMAs or staff, shaped around team needs.",
      delivery: ["Price varies by team size & needs", "Skills audit & gap analysis included", "Flexible virtual or hybrid delivery", "Tailored curriculum to workflows", "HIPAA team compliance training", "Ongoing support & reporting"],
      badge: "Clinic & Enterprise",
      paymentUrl: undefined,
      paymentCtaLabel: undefined,
      ctaLabel: "Book a Consultation",
    },
    {
      name: careerDevelopmentProgramme.title,
      price: careerDevelopmentProgramme.price,
      duration: careerDevelopmentProgramme.duration,
      description: careerDevelopmentProgramme.description,
      delivery: [...careerDevelopmentProgramme.trainingInclusions],
      trainingMode: "other" as const,
      registrationUrl: activeCareerDevelopmentIntake.registrationUrl,
      ctaLabel: "Register Now",
    },
  ] as TrainingTier[],
  topics: [
    { title: "Healthcare Administration", description: "Learners build familiarity with everyday healthcare administration, including scheduling, patient communication, documentation, referrals, and privacy-conscious working habits. The goal is to understand how these tasks connect within a healthcare team, not simply how to complete them in isolation.", items: ["Appointment scheduling", "Patient communication", "Medical documentation", "Referrals and follow-up", "Privacy awareness and responsible information handling"] },
    { title: "Insurance & Revenue Cycle", description: "Learners are introduced to the administrative side of insurance verification, authorization workflows, billing support, and related follow-up. Training focuses on understanding how these tasks fit into the wider workflow and when questions need to be escalated.", items: ["Insurance verification", "Billing support", "Authorization workflows", "Related follow-up"] },
    { title: "Digital Tools", description: "Learners build confidence using common productivity tools, organizing digital workflows, and working around systems used in healthcare administration. The focus is on staying organized, communicating clearly, and handling routine tasks responsibly in a remote environment.", items: ["Productivity tools", "Workflow organisation", "Digital task tracking", "EHR-adjacent administrative processes"] },
    { title: "Career Development", description: "Career preparation helps learners present their skills more clearly and understand what employers may expect in remote healthcare support roles. Topics may include CV preparation, LinkedIn, interview readiness, job-search preparation, and professional communication.", items: ["CV preparation", "LinkedIn optimisation for VMAs", "Interview readiness", "Job-search preparation", "Professional communication"] },
  ],
  journey: [
    { number: "01", title: "Choose your path", description: "Start with the programme that best matches your experience, goals, and the level of guidance you want." },
    { number: "02", title: "Enrol or register", description: "Join through the available registration process or contact MedLink VA if you need help choosing the right programme." },
    { number: "03", title: "Learn through practical sessions", description: "Work through healthcare administrative topics, examples, exercises, and guided practice designed to make the learning feel relevant." },
    { number: "04", title: "Receive guidance and feedback", description: "Depending on the programme, learners may receive live support, feedback, individual guidance, or community Q&A." },
    { number: "05", title: "Complete your programme", description: "Finish the required learning activities and, where included, receive a certificate of completion." },
  ],
  futureFields: [
    "class title",
    "short description",
    "instructor",
    "date",
    "duration",
    "price",
    "registration link",
    "status",
  ],
  stayInTouch: {
    title: "Ready to build your VMA skills?",
    description:
      "Tell us what you want to learn or ask about training for your healthcare team.",
    primaryAction: { label: "Explore Training", to: "#programmes" },
    secondaryAction: { label: "Book a Consultation", to: "/book-consultation" },
  },
} as const;

export function isDirectPaymentTier(item: { name?: string; price?: string; paymentUrl?: string }) {
  return ["Guided Path", "Full VMA Bootcamp", "Career Launchpad"].includes(item.name ?? "") && Boolean(item.paymentUrl?.startsWith("https://"));
}
