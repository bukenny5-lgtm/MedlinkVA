import {
  createLeadResponse,
  readOptionalStringField,
  readStringArrayField,
  readStringField,
  sendBrevoTransactionalEmail,
  type LeadEnv,
} from "../_shared/leadCapture";
import { readOptionalNormalizedPhoneField } from "../_shared/phone";

type ConsultationSubmission = {
  availability: string;
  careerSupportInterest: string;
  contactType: string;
  consultationReason: string;
  email: string;
  firstName: string;
  fullName: string;
  lastName: string;
  organization: string;
  phone: string;
  practiceType: string;
  preferredContactMethod: string;
  servicesOfInterest: string[];
  supportNeeds: string;
  trainingInterest: string;
  website: string;
};

function splitFullName(fullName: string) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  return {
    firstName: parts[0] ?? "",
    lastName: parts.slice(1).join(" "),
  };
}

function buildConsultationNotificationText(payload: ConsultationSubmission) {
  return [
    "New Consultation Request - MedLink VA Website",
    "",
    `Full name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    payload.phone ? `Phone / WhatsApp: ${payload.phone}` : "",
    payload.contactType ? `Contacting MedLink VA as: ${payload.contactType}` : "",
    payload.consultationReason ? `What they would like to discuss: ${payload.consultationReason}` : "",
    payload.organization ? `Practice / organization: ${payload.organization}` : "",
    payload.practiceType ? `Practice type: ${payload.practiceType}` : "",
    payload.servicesOfInterest.length ? `Services of interest: ${payload.servicesOfInterest.join(", ")}` : "",
    payload.trainingInterest ? `Training interest: ${payload.trainingInterest}` : "",
    payload.careerSupportInterest ? `Career support interest: ${payload.careerSupportInterest}` : "",
    `Preferred contact method: ${payload.preferredContactMethod}`,
    "",
    `Tell us how we can help:\n${payload.supportNeeds}`,
    payload.availability ? `\nPreferred consultation time / availability:\n${payload.availability}` : "",
    "",
    "Submitted through medlinkva.com consultation form",
  ]
    .filter((line) => line.length > 0)
    .join("\n");
}

function buildVisitorConfirmationText(payload: ConsultationSubmission) {
  return [
    `Hello ${payload.firstName},`,
    "",
    "Thank you for contacting MedLink VA.",
    "",
    payload.consultationReason
      ? `We have received your inquiry about: ${payload.consultationReason}`
      : "We have received your consultation request.",
    "",
    "A member of our team will review your request and contact you using the details you provided.",
    "",
    "If you need to reach us sooner:",
    "info@medlinkva.com",
    "+256 785 724 420",
    "",
    "MedLink VA",
  ].join("\n");
}

function parseConsultationSubmission(body: Record<string, unknown>): ConsultationSubmission {
  const fullName = readStringField(body, "consult-full-name", { minLength: 1, maxLength: 240 });
  const name = splitFullName(fullName);

  return {
    availability: readOptionalStringField(body, "consult-availability", 500),
    careerSupportInterest: readOptionalStringField(body, "consult-career-support-interest", 150),
    contactType: readStringField(body, "consult-contact-type", { minLength: 1, maxLength: 150 }),
    consultationReason: readStringField(body, "consultation-reason", { minLength: 1, maxLength: 150 }),
    email: readStringField(body, "consult-email", { minLength: 5, maxLength: 254 }),
    firstName: name.firstName,
    fullName,
    lastName: name.lastName,
    organization: readOptionalStringField(body, "consult-organization", 150),
    phone: readOptionalNormalizedPhoneField(body, "consult-phone", "consult-phone-country"),
    practiceType: readOptionalStringField(body, "consult-practice-type", 150),
    preferredContactMethod: readStringField(body, "preferred-contact-method", { minLength: 1, maxLength: 120 }),
    servicesOfInterest: readStringArrayField(body, "services-of-interest", 12),
    supportNeeds: readStringField(body, "consult-support-needs", { minLength: 1, maxLength: 4_000 }),
    trainingInterest: readOptionalStringField(body, "consult-training-interest", 150),
    website: readOptionalStringField(body, "website", 200),
  };
}

export async function onRequest(context: { request: Request; env: LeadEnv }) {
  return createLeadResponse(context.request, context.env, {
    routeKey: "consultation",
    listIdKey: "BREVO_CONSULTATION_LIST_ID",
    successMessage: "Your consultation request has been sent.",
    parseBody: (body) => parseConsultationSubmission(body),
    buildBrevoPayload: (payload, listId) => ({
      email: payload.email,
      listIds: [listId],
      updateEnabled: true,
      emailBlacklisted: false,
      attributes: {
        FIRSTNAME: payload.firstName,
        LASTNAME: payload.lastName,
        MEDLINK_CONTACT_TYPE: payload.contactType,
        MEDLINK_CONSULTATION_REASON: payload.consultationReason,
        MEDLINK_PRACTICE_TYPE: payload.practiceType,
        MEDLINK_SERVICES_OF_INTEREST: payload.servicesOfInterest.join(", "),
        MEDLINK_TRAINING_INTEREST: payload.trainingInterest,
        MEDLINK_CAREER_SUPPORT_INTEREST: payload.careerSupportInterest,
        MEDLINK_PREFERRED_CONTACT_METHOD: payload.preferredContactMethod,
        MEDLINK_SUPPORT_NEEDS: payload.supportNeeds,
        MEDLINK_AVAILABILITY_NOTE: payload.availability,
        MEDLINK_LEAD_SOURCE: "Consultation request",
        ...(payload.phone ? { SMS: payload.phone } : {}),
        ...(payload.organization ? { COMPANY: payload.organization } : {}),
      },
    }),
    onSuccess: async (payload, env) => {
      const fromEmail = env.BREVO_NOTIFICATION_FROM_EMAIL?.trim();
      const fromName = env.BREVO_NOTIFICATION_FROM_NAME?.trim() || "MedLink VA Website";
      const toEmail = env.BREVO_NOTIFICATION_TO_EMAIL?.trim() || "info@medlinkva.com";

      if (fromEmail) {
        await sendBrevoTransactionalEmail(env.BREVO_API_KEY?.trim() ?? "", {
          sender: { email: fromEmail, name: fromName },
          subject: "New Consultation Request - MedLink VA Website",
          textContent: buildConsultationNotificationText(payload),
          to: [{ email: toEmail }],
          replyTo: { email: payload.email },
        });
      }

      const topic = payload.consultationReason || payload.trainingInterest;
      const confirmationSent = await sendBrevoTransactionalEmail(env.BREVO_API_KEY?.trim() ?? "", {
        sender: { email: fromEmail || "info@medlinkva.com", name: "MedLink VA" },
        subject: topic ? `MedLink VA — We received your ${topic} inquiry` : "MedLink VA — We received your inquiry",
        textContent: buildVisitorConfirmationText(payload),
        to: [{ email: payload.email }],
      });

      return { confirmationSent };
    },
  });
}
