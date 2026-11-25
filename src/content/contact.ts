import { siteContent } from "./site";
import { servicesContent } from "./services";

export type FieldOption = {
  label: string;
  value: string;
};

export type FormFieldConfig = {
  id: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select";
  placeholder: string;
  required?: boolean;
  helpText?: string;
  options?: readonly FieldOption[];
  rows?: number;
};

const serviceOptions = servicesContent.services.map((service) => ({
  label: service.title,
  value: service.title,
}));

const practiceTypeOptions = [
  { label: "Medical practice", value: "Medical practice" },
  { label: "Dental practice", value: "Dental practice" },
  { label: "Mental health provider", value: "Mental health provider" },
  { label: "Specialist practice", value: "Specialist practice" },
  { label: "Telehealth provider", value: "Telehealth provider" },
  { label: "Healthcare organization", value: "Healthcare organization" },
  { label: "Other", value: "Other" },
];

const contactMethodOptions = [
  { label: "Email", value: "Email" },
  { label: "Phone call", value: "Phone call" },
  { label: "WhatsApp", value: "WhatsApp" },
];

const contactTypeOptions = [
  { label: "Prospective trainee / student", value: "Prospective trainee / student" },
  { label: "Healthcare practice / clinic", value: "Healthcare practice / clinic" },
  { label: "Healthcare organization", value: "Healthcare organization" },
  { label: "Current or aspiring Virtual Medical Assistant", value: "Current or aspiring Virtual Medical Assistant" },
  { label: "Business / potential partner", value: "Business / potential partner" },
  { label: "Individual seeking information", value: "Individual seeking information" },
  { label: "Other", value: "Other" },
];

const consultationReasonOptions = [
  { label: "Medical VA training", value: "Medical VA training" },
  { label: "Hiring a Virtual Medical Assistant", value: "Hiring a Virtual Medical Assistant" },
  { label: "VMA staffing packages", value: "VMA staffing packages" },
  { label: "Healthcare administrative support", value: "Healthcare administrative support" },
  { label: "Career guidance / VMA opportunities", value: "Career guidance / VMA opportunities" },
  { label: "Partnership / collaboration", value: "Partnership / collaboration" },
  { label: "General inquiry", value: "General inquiry" },
  { label: "Other", value: "Other" },
];

const trainingInterestOptions = [
  { label: "Foundations", value: "Foundations" },
  { label: "Guided Path", value: "Guided Path" },
  { label: "Full VMA Bootcamp", value: "Full VMA Bootcamp" },
  { label: "Career Launchpad", value: "Career Launchpad" },
  { label: "Not sure — I need guidance", value: "Not sure — I need guidance" },
];

const careerSupportOptions = [
  { label: "Becoming a Virtual Medical Assistant", value: "Becoming a Virtual Medical Assistant" },
  { label: "Career guidance", value: "Career guidance" },
  { label: "Training options", value: "Training options" },
  { label: "Opportunities with MedLink VA", value: "Opportunities with MedLink VA" },
  { label: "General VMA inquiry", value: "General VMA inquiry" },
];
export const contactContent = {
  hero: {
    eyebrow: "Contact",
    title: "Let’s talk about training or practice support",
    description:
      "Ask about Virtual Medical Assistant training or tell us about the administrative support your practice needs.",
    actions: [
      { label: "Book a Consultation", to: "/book-consultation", variant: "primary" as const },
      { label: "View Services", to: "/services", variant: "secondary" as const },
    ],
  },
  contactDetails: [
    {
      label: "Email",
      value: siteContent.contactEmail,
      href: `mailto:${siteContent.contactEmail}`,
    },
    {
      label: "Phone",
      value: siteContent.phone,
      href: "tel:+256785724420",
    },
    {
      label: "Availability note",
      value: "Please allow a little time for a reply.",
    },
  ],
  introduction:
    "Contact us by email, phone, or WhatsApp for training questions and healthcare administrative support. Please keep messages free of confidential patient data.",
  form: {
    title: "Send a message securely",
    submitLabel: "Send message",
    notice: "Your message will be sent securely.",
    privacyNote: "Please do not submit confidential patient or medical information through this form.",
    fields: [
      {
        id: "contact-first-name",
        label: "First name",
        type: "text",
        placeholder: "Enter your first name",
        required: true,
      },
      {
        id: "contact-last-name",
        label: "Last name",
        type: "text",
        placeholder: "Enter your last name",
        required: true,
      },
      {
        id: "contact-email",
        label: "Email",
        type: "email",
        placeholder: "name@practice.com",
        required: true,
      },
      {
        id: "contact-phone",
        label: "Phone",
        type: "tel",
        placeholder: "Optional phone number",
        helpText: "Optional. Choose a country if you enter a local number without a +country code.",
      },
      {
        id: "contact-organization",
        label: "Practice / organization name",
        type: "text",
        placeholder: "Practice or organization name",
        helpText: "Optional.",
      },
      {
        id: "contact-service",
        label: "Service of interest",
        type: "select",
        placeholder: "Select a service",
        required: true,
        options: serviceOptions,
      },
      {
        id: "contact-message",
        label: "Message",
        type: "textarea",
        placeholder: "Tell us what you need help with",
        required: true,
        rows: 5,
        helpText: "Keep this focused on business support needs rather than patient information.",
      },
    ] satisfies readonly FormFieldConfig[],
  },
  alternativeMethods: [
    {
      title: "Book a consultation",
      description: "Use the dedicated consultation page when you want to share more context up front.",
      to: "/book-consultation",
    },
    {
      title: "Review services",
      description: "See the current service categories if you are still comparing options.",
      to: "/services",
    },
  ],
  faqTeaser: [
    "Share a brief summary of what you need help with.",
    "Sensitive patient data should never be entered into a public contact form.",
    "Include the best contact details for a reply.",
  ],
  consultationPrompt:
    "If your inquiry is about a potential engagement, the consultation page asks for a little more context in a separate secure form.",
  contactLabel: "Email Medlink VA",
  contactHref: `mailto:${siteContent.contactEmail}`,
  practiceTypeOptions,
  contactMethodOptions,
} as const;

export const consultationContent = {
  hero: {
    eyebrow: "Consultation",
    title: "Book a Consultation",
    description:
      "Whether you are looking to train as a Virtual Medical Assistant, hire a VMA, explore healthcare support services, or simply need more information, tell us what you need and our team will guide you.",
    actions: [
      { label: "Contact Medlink VA", to: "/contact", variant: "secondary" as const },
      { label: "View Services", to: "/services", variant: "secondary" as const },
    ],
  },
  introduction:
    "Tell us who you are, what you would like to discuss, and how our team can guide you. This form is for consultation requests and general follow-up, not live scheduling.",
  trustPoints: [
    "A conversation shaped around what you want to discuss",
    "Clear next steps and personal follow-up",
    "Support for trainees, practices, organizations, and partners",
  ],
  whatHappensNext: [
    "Tell us who you are and what you would like to discuss.",
    "Share only the details our team needs to understand your request.",
    "We will review your request and follow up using your preferred contact method.",
  ],
  form: {
    title: "Consultation request details",
    submitLabel: "Request a Consultation",
    notice: "Your consultation request will be sent securely.",
    privacyNote:
      "Please do not submit confidential patient, medical, or other sensitive information through this form.",
    fields: [
      {
        id: "consult-full-name",
        label: "Full name",
        type: "text",
        placeholder: "Enter your full name",
        required: true,
      },
      {
        id: "consult-email",
        label: "Email address",
        type: "email",
        placeholder: "name@example.com",
        required: true,
      },
      {
        id: "consult-phone",
        label: "Phone / WhatsApp number",
        type: "tel",
        placeholder: "Optional phone or WhatsApp number",
        helpText: "Optional, but helpful if you prefer a phone or WhatsApp follow-up. Choose a country if you enter a local number.",
      },
      {
        id: "consult-organization",
        label: "Practice / organization",
        type: "text",
        placeholder: "Practice, organization, or business name",
        helpText: "Optional.",
      },
      {
        id: "consult-contact-type",
        label: "I am contacting MedLink VA as...",
        type: "select",
        placeholder: "Select the option that best describes you",
        required: true,
        options: contactTypeOptions,
      },
      {
        id: "consultation-reason",
        label: "What would you like to discuss?",
        type: "select",
        placeholder: "Select a topic",
        required: true,
        options: consultationReasonOptions,
      },
      {
        id: "consult-practice-type",
        label: "Practice type",
        type: "select",
        placeholder: "Select a practice type",
        options: practiceTypeOptions,
      },
      {
        id: "consult-training-interest",
        label: "Training interest",
        type: "select",
        placeholder: "Select a training option",
        options: trainingInterestOptions,
      },
      {
        id: "consult-career-support-interest",
        label: "Career support interest",
        type: "select",
        placeholder: "Select a career support option",
        options: careerSupportOptions,
      },
      {
        id: "consult-support-needs",
        label: "Tell us how we can help",
        type: "textarea",
        placeholder: "Briefly tell us what you would like to discuss or what support you are looking for.",
        required: true,
        rows: 5,
        helpText: "Keep this focused on your request rather than confidential patient or medical information.",
      },
      {
        id: "consult-availability",
        label: "Preferred consultation time / availability",
        type: "textarea",
        placeholder: "Share a suitable day, time, or time window.",
        rows: 3,
        helpText: "Optional. This helps our team plan the best time to follow up.",
      },
    ] satisfies readonly FormFieldConfig[],
  },
  serviceOptions,
  contactTypeOptions,
  consultationReasonOptions,
  trainingInterestOptions,
  careerSupportOptions,
  contactMethodOptions,
  schedulePrompt:
    "This form is a consultation request, not a live scheduling system.",
} as const;
