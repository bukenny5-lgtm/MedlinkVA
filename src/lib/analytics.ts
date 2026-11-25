type AnalyticsPrimitive = string | number | boolean;
export type AnalyticsParams = Record<string, AnalyticsPrimitive | undefined>;

const measurementIdPattern = /^G-[A-Z0-9]+$/i;
let lastTrackedPath: string | null = null;

function getMeasurementId() {
  const value = import.meta.env.VITE_GA_MEASUREMENT_ID;
  return typeof value === "string" && measurementIdPattern.test(value.trim()) ? value.trim() : null;
}

function canUseAnalytics() {
  return import.meta.env.PROD && typeof window !== 'undefined' && Boolean(getMeasurementId()) && typeof window.gtag === 'function';
}

function isDebugMode() {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  return params.has("gtm_debug") || params.has("tagassistant") || params.has("gtm_auth") || params.has("gtm_preview");
}

export function trackEvent(name: string, params?: AnalyticsParams) {
  if (!canUseAnalytics() || !window.gtag) return;
  const cleanParams = Object.fromEntries(Object.entries(params ?? {}).filter(([, value]) => value !== undefined));
  window.gtag("event", name, {
    ...cleanParams,
    ...(isDebugMode() ? { debug_mode: true } : {}),
  });
}

export function trackPageView(pathname: string) {
  const normalizedPath = pathname.startsWith("/verify/") ? "/verify/:token" : pathname || "/";
  if (lastTrackedPath === normalizedPath) return;
  lastTrackedPath = normalizedPath;
  const pageUrl = new URL(window.location.href);
  pageUrl.hash = "";
  if (pageUrl.pathname === "/verify" || pageUrl.pathname.startsWith("/verify/")) {
    pageUrl.searchParams.delete("number");
    pageUrl.searchParams.delete("certificate");
    if (pageUrl.pathname.startsWith("/verify/")) pageUrl.pathname = "/verify/:token";
  }
  trackEvent("page_view", {
    page_path: `${normalizedPath}${pageUrl.search}`,
    page_title: document.title,
    page_location: pageUrl.href,
  });
}

export function trackCtaClick(label: string, destination: string, location: string) {
  trackEvent("cta_click", { cta_label: label, cta_location: location, destination });
}

export function trackTrainingCtaClick(programName: string, label: string, destination: string, options?: { trainingMode?: "one-on-one" | "group" | "other"; destinationType?: "consultation" | "external_checkout" | "internal" }) {
  trackEvent("training_cta_click", {
    programme: programName,
    program_name: programName,
    cta_label: label,
    destination,
    ...(options?.trainingMode ? { training_mode: options.trainingMode } : {}),
    ...(options?.destinationType ? { destination_type: options.destinationType } : {}),
  });
}

export function trackTrainingCheckoutClick(programName: string, destination: string, trainingMode: "one-on-one" | "group" | "other" = "group") {
  trackEvent("training_checkout_click", {
    programme: programName,
    training_mode: trainingMode,
    destination_type: "external_checkout",
    destination,
  });
}
export function trackTrainingWhatsappClick(programName: string) {
  trackEvent("training_whatsapp_click", {
    programme: programName,
    training_mode: "one-on-one",
    destination_type: "whatsapp",
  });
}
export function trackTrainingOpen(name: "training_path_open", destination: string) {
  trackEvent(name, { destination });
}

export function trackServiceCtaClick(serviceName: string, label: string) {
  trackEvent("service_cta_click", { service_name: serviceName, cta_label: label });
}

export function trackHireMvaCtaClick(label: string, destination: string, location: string) {
  trackEvent("hire_vma_click", {
    cta_name: "hire_a_vma",
    cta_label: label,
    cta_location: location,
    page_path: typeof window === "undefined" ? undefined : window.location.pathname,
    audience: "healthcare_practice",
    destination,
    destination_type: destination.startsWith("/") ? "internal_route" : "external",
  });
}

export function trackHireMvaWhatsappClick(location: string) {
  trackEvent("hire_vma_whatsapp_click", {
    cta_name: "hire_a_vma",
    cta_location: location,
    page_path: typeof window === "undefined" ? undefined : window.location.pathname,
    audience: "healthcare_practice",
    destination_type: "whatsapp",
    intent: "managed_hiring",
  });
}

export function trackConsultationClick(label: string, destination: string, location: string) {
  trackEvent("consultation_click", {
    cta_name: "book_consultation",
    cta_label: label,
    cta_location: location,
    page_path: typeof window === "undefined" ? undefined : window.location.pathname,
    audience: "healthcare_practice",
    destination,
    destination_type: "consultation",
  });
}

export function trackImpactCtaClick(label: string, destination: string, location: string) {
  trackEvent("impact_cta_click", { cta_label: label, destination, cta_location: location });
}

export function trackResourceOpen(slug: string, title: string) {
  trackEvent("resource_open", { resource_slug: slug, resource_title: title });
}

export function trackResourceCategoryOpen(category: string) {
  trackEvent("resource_category_open", { category });
}

export function trackHealthcareTeamCtaClick(teamType: string, destination: string) {
  trackEvent("healthcare_team_cta_click", { team_type: teamType, destination });
}

declare global {
  interface Window {
    dataLayer?: unknown[][];
    gtag?: (...args: unknown[]) => void;
  }
}
