import { ChangeEvent, FormEvent, useState } from "react";
import { Seo } from "../components/Seo";
import { HomeSection } from "../components/home/HomeSection";
import { SectionHeading } from "../components/home/SectionHeading";
import { PageCta } from "../components/shared/PageCta";
import { PageHero } from "../components/shared/PageHero";
import { InfoCard } from "../components/shared/InfoCard";
import { FormField } from "../components/shared/FormField";
import { PhoneFieldGroup } from "../components/shared/PhoneFieldGroup";
import { clientAssets } from "../lib/assets";
import { consultationContent } from "../content/contact";
import { submitLeadForm } from "../lib/leads/api";
import { readMultiValueField, readTrimmedField, readTrimmedOptionalField } from "../lib/leads/formData";
import { normalizePhoneNumber } from "../../functions/_shared/phone";
import { trackEvent } from "../lib/analytics";

const controlClass =
  "min-h-11 w-full rounded-2xl border border-brand-border bg-white px-4 py-3 text-sm text-brand-charcoal outline-none transition-colors placeholder:text-brand-charcoal/45 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20";

type RenderFieldOptions = {
  value?: string;
  required?: boolean;
  onChange?: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
};

function renderConsultationField(id: string, options?: RenderFieldOptions) {
  const field = consultationContent.form.fields.find((item) => item.id === id);

  if (!field) {
    return null;
  }

  const required = options?.required ?? field.required;

  if (field.type === "select") {
    return (
      <FormField id={field.id} label={field.label} required={required} hint={field.helpText}>
        <select
          id={field.id}
          name={field.id}
          className={controlClass}
          value={options?.value}
          onChange={options?.onChange}
          required={required}
        >
          <option value="" disabled>
            {field.placeholder}
          </option>
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </FormField>
    );
  }

  if (field.type === "textarea") {
    return (
      <FormField id={field.id} label={field.label} required={required} hint={field.helpText}>
        <textarea
          id={field.id}
          name={field.id}
          rows={field.rows ?? 4}
          placeholder={field.placeholder}
          className={controlClass}
          value={options?.value}
          onChange={options?.onChange}
          required={required}
        />
      </FormField>
    );
  }

  return (
    <FormField id={field.id} label={field.label} required={required} hint={field.helpText}>
      <input
        id={field.id}
        name={field.id}
        type={field.type}
        placeholder={field.placeholder}
        className={controlClass}
        value={options?.value}
        onChange={options?.onChange}
        required={required}
      />
    </FormField>
  );
}
export function BookConsultationPage() {
  const [statusMessage, setStatusMessage] = useState<string>(consultationContent.form.notice);
  const [statusTone, setStatusTone] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [servicesError, setServicesError] = useState("");
  const [contactType, setContactType] = useState("");
  const [consultationReason, setConsultationReason] = useState("");

  const isHealthcareFlow =
    contactType === "Healthcare practice / clinic" ||
    contactType === "Healthcare organization" ||
    consultationReason === "Hiring a Virtual Medical Assistant" ||
    consultationReason === "VMA staffing packages" ||
    consultationReason === "Healthcare administrative support";
  const showTrainingFlow = consultationReason === "Medical VA training";
  const showCareerFlow =
    contactType === "Current or aspiring Virtual Medical Assistant" ||
    consultationReason === "Career guidance / VMA opportunities";
  const showOrganizationField = isHealthcareFlow || contactType === "Business / potential partner";

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const servicesOfInterest = readMultiValueField(formData, "services-of-interest");

    setIsSubmitting(true);
    setStatusTone("loading");
    setStatusMessage("Sending your consultation request...");
    setPhoneError("");
    setServicesError("");

    if (isHealthcareFlow && servicesOfInterest.length === 0) {
      setStatusTone("error");
      setStatusMessage("Please select at least one service area to discuss.");
      setServicesError("Select at least one service area.");
      setIsSubmitting(false);
      return;
    }

    const phone = readTrimmedOptionalField(formData, "consult-phone");
    const phoneCountry = readTrimmedField(formData, "consult-phone-country");
    const normalizedPhone = normalizePhoneNumber(phone, phoneCountry);

    if (normalizedPhone.error) {
      setStatusTone("error");
      setStatusMessage(normalizedPhone.error);
      setPhoneError(normalizedPhone.error);
      setIsSubmitting(false);
      return;
    }

    const result = await submitLeadForm("/api/consultation", {
      "consult-full-name": readTrimmedField(formData, "consult-full-name"),
      "consult-email": readTrimmedField(formData, "consult-email"),
      "consult-phone": normalizedPhone.normalized ?? "",
      "consult-phone-country": phoneCountry,
      "consult-organization": showOrganizationField ? readTrimmedOptionalField(formData, "consult-organization") : "",
      "consult-contact-type": readTrimmedField(formData, "consult-contact-type"),
      "consultation-reason": readTrimmedField(formData, "consultation-reason"),
      "consult-practice-type": isHealthcareFlow ? readTrimmedOptionalField(formData, "consult-practice-type") : "",
      "services-of-interest": isHealthcareFlow ? servicesOfInterest : [],
      "consult-training-interest": showTrainingFlow ? readTrimmedOptionalField(formData, "consult-training-interest") : "",
      "consult-career-support-interest": showCareerFlow ? readTrimmedOptionalField(formData, "consult-career-support-interest") : "",
      "preferred-contact-method": readTrimmedField(formData, "preferred-contact-method"),
      "consult-support-needs": readTrimmedField(formData, "consult-support-needs"),
      "consult-availability": readTrimmedOptionalField(formData, "consult-availability"),
      website: readTrimmedOptionalField(formData, "website"),
    });

    if (result.ok) {
      trackEvent("consultation_submit", {
        contact_type: readTrimmedField(formData, "consult-contact-type"),
        consultation_reason: readTrimmedField(formData, "consultation-reason"),
      });
      setStatusTone("success");
      setStatusMessage(result.message);
      setContactType("");
      setConsultationReason("");
      setServicesError("");
      form.reset();
    } else {
      setStatusTone("error");
      setStatusMessage(
        result.configuration
          ? "We couldn’t send your request right now. Please use the Contact page to reach us directly."
          : result.message,
      );
    }

    setIsSubmitting(false);
  };
  return (
    <article className="space-y-12">
      <Seo
        title="Book a Consultation | MedLink VA"
        description="Book a consultation with Medlink VA through a secure request form that captures business context, preferred contact details, and support needs."
        image={clientAssets.supportPhoto}
      />

      <PageHero
        eyebrow={consultationContent.hero.eyebrow}
        title={consultationContent.hero.title}
        description={consultationContent.hero.description}
        actions={consultationContent.hero.actions}
        image={{
          src: clientAssets.supportPhoto,
          alt: "Medlink VA team member supporting a virtual healthcare workflow on a laptop",
        }}
      />

      <HomeSection className="bg-brand-background py-16 sm:py-20">
        <SectionHeading
          eyebrow="Trust & reassurance"
          title="Let’s understand what you need"
          description={consultationContent.introduction}
        />

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {consultationContent.trustPoints.map((point) => (
            <InfoCard key={point} title={point} />
          ))}
        </div>
      </HomeSection>

      <HomeSection className="bg-white py-16 sm:py-20">
        <div className="grid min-w-0 items-start gap-8 pb-4 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="What happens next"
              title="From your request to a useful conversation"
              description="Share your priorities below. We’ll review your request and get in touch to discuss next steps."
            />

            <div className="space-y-4">
              {consultationContent.whatHappensNext.map((item, index) => (
                <InfoCard key={item} eyebrow={`Step ${index + 1}`} title={item} />
              ))}
            </div>

            <InfoCard
              eyebrow="Service themes"
              title="The consultation can cover the current support categories"
              description="Use the form to point us toward the areas that need the most help."
              bullets={consultationContent.serviceOptions.map((option) => option.label)}
            />
          </div>

          <div className="surface-card p-6 sm:p-8">
            <form className="space-y-5" onSubmit={onSubmit}>
  <div className="grid gap-5 sm:grid-cols-2">
    {renderConsultationField("consult-full-name")}
    {renderConsultationField("consult-email")}
  </div>

  <PhoneFieldGroup
    phoneFieldId="consult-phone"
    countryFieldId="consult-phone-country"
    phoneLabel="Phone / WhatsApp number"
    hint="Optional, but helpful if you prefer a phone or WhatsApp follow-up. Choose a country if you enter a local number."
    error={phoneError}
    onChange={() => setPhoneError("")}
  />

  <div className="grid gap-5 sm:grid-cols-2">
    {renderConsultationField("consult-contact-type", {
      value: contactType,
      onChange: (event) => setContactType(event.target.value),
    })}
    {renderConsultationField("consultation-reason", {
      value: consultationReason,
      onChange: (event) => setConsultationReason(event.target.value),
    })}
  </div>

  {showOrganizationField ? renderConsultationField("consult-organization") : null}

  {isHealthcareFlow ? (
    <>
      {renderConsultationField("consult-practice-type", { required: true })}

      <fieldset className="rounded-3xl border border-brand-border bg-brand-muted/30 p-4 sm:p-5" aria-describedby={servicesError ? "services-error" : undefined}>
        <legend className="px-1 text-sm font-medium text-brand-navy">Services of interest</legend>
        <p className="mt-1 text-xs leading-5 text-brand-charcoal/65">Select the areas you would like to discuss.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {consultationContent.serviceOptions.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-start gap-3 rounded-2xl border border-brand-border bg-white px-4 py-3 text-sm text-brand-charcoal shadow-soft transition-colors hover:border-brand-accent/50"
            >
              <input
                type="checkbox"
                name="services-of-interest"
                value={option.value}
                className="mt-1 h-4 w-4 rounded border-brand-border text-brand-accent focus:ring-brand-accent"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
        {servicesError ? <p id="services-error" className="mt-3 text-sm text-red-600" role="alert">{servicesError}</p> : null}
      </fieldset>
    </>
  ) : null}

  {showTrainingFlow ? renderConsultationField("consult-training-interest", { required: true }) : null}
  {showCareerFlow ? renderConsultationField("consult-career-support-interest") : null}

  {renderConsultationField("consult-support-needs")}

  <FormField
    id="consult-preferred-contact"
    label="Preferred contact method"
    hint="Select the method that works best for a follow-up."
    required
  >
    <select id="consult-preferred-contact" name="preferred-contact-method" className={controlClass} defaultValue="" required>
      <option value="" disabled>
        Select a contact method
      </option>
      {consultationContent.contactMethodOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </FormField>

  {renderConsultationField("consult-availability")}

  <div className="sr-only" aria-hidden="true">
    <label htmlFor="consult-website">Website</label>
    <input id="consult-website" name="website" tabIndex={-1} autoComplete="off" />
  </div>

  <p className="rounded-2xl border border-brand-border bg-brand-muted/40 px-4 py-3 text-sm leading-7 text-brand-charcoal/75">
    {consultationContent.form.privacyNote}
  </p>

  <p className="text-sm leading-6 text-brand-charcoal/70">
    {consultationContent.schedulePrompt}
  </p>

  <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
    {isSubmitting ? "Sending..." : consultationContent.form.submitLabel}
  </button>

  <p
    className={[
      "text-sm leading-6",
      statusTone === "error" ? "text-red-600" : statusTone === "success" ? "text-brand-accent" : "text-brand-charcoal/70",
    ].join(" ")}
    aria-live="polite"
  >
    {statusMessage}
  </p>
</form>
          </div>
        </div>
      </HomeSection>

      <PageCta
        title="Need a lighter first touch?"
        description="If you are not ready for a consultation yet, the contact page can be used for a simpler inquiry."
        primaryAction={{ label: "Contact Medlink VA", to: "/contact" }}
        secondaryAction={{ label: "View Services", to: "/services" }}
      />
    </article>
  );
}
