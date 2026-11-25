import { useEffect } from "react";
import { clientAssets } from "../lib/assets";
import { useCmsBundle } from "../lib/cms/SiteContentProvider";
import { officialFacebookUrl, officialInstagramUrl, resolveResolvedSiteSettings } from "../lib/cms/siteSettings";

type SeoProps = {
  title: string;
  description?: string;
  robots?: string;
  image?: string;
  structuredData?: Record<string, unknown> | readonly Record<string, unknown>[];
};

const defaultDescription =
  "MedLink VA provides practical Virtual Medical Assistant training and helps healthcare practices access trained remote healthcare support.";
const productionBaseUrl = "https://medlinkva.com/";
const metadataBrandName = "MedLink VA";

function setOrCreateMeta(selector: string, attribute: "name" | "property", key: string, value: string) {
  const existing = document.head.querySelector<HTMLMetaElement>(selector);

  if (existing) {
    existing.setAttribute("content", value);
    return;
  }

  const meta = document.createElement("meta");
  meta.setAttribute(attribute, key);
  meta.setAttribute("content", value);
  document.head.append(meta);
}

function setCanonical(pathname: string) {
  const canonicalHref = new URL(pathname, productionBaseUrl).href;
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (existing) {
    existing.href = canonicalHref;
    return;
  }

  const link = document.createElement("link");
  link.rel = "canonical";
  link.href = canonicalHref;
  document.head.append(link);
}

function upsertJsonLd(id: string, data?: Record<string, unknown> | readonly Record<string, unknown>[]) {
  const existing = document.head.querySelector<HTMLScriptElement>(`script[data-jsonld-id="${id}"]`);

  if (!data) {
    existing?.remove();
    return;
  }

  const json = JSON.stringify(data);

  if (existing) {
    existing.textContent = json;
    return;
  }

  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.setAttribute("data-jsonld-id", id);
  script.textContent = json;
  document.head.append(script);
}

export function Seo({
  title,
  description = defaultDescription,
  robots = "index,follow",
  image,
  structuredData,
}: SeoProps) {
  const cmsBundle = useCmsBundle();
  const site = resolveResolvedSiteSettings(cmsBundle);

  useEffect(() => {
    const fullTitle = title.toLowerCase().includes(metadataBrandName.toLowerCase()) ? title : `${title} | ${metadataBrandName}`;
    const origin = productionBaseUrl;
    const currentUrl = new URL(window.location.pathname, origin).href;
    const absoluteImage = new URL(image ?? clientAssets.hero, origin).href;
    const pageLabelMap: Record<string, string> = {
      "/": "Home",
      "/services": "Services",
      "/about": "About",
      "/how-it-works": "How It Works",
      "/jobs": "Jobs",
      "/classes": "Classes",
      "/resources": "Resources",
      "/events/official-launch": "MedLink VA Official Launch",
      "/faqs": "FAQs",
      "/hire-an-mva": "Hire an MVA",
      "/impact": "Impact",
      "/how-we-prepare-mvas": "How We Prepare MVAs",
      "/privacy-and-compliance": "Privacy & Compliance",
      "/healthcare-teams/family-medicine": "Family Medicine",
      "/healthcare-teams/dental-practices": "Dental Practices",
      "/healthcare-teams/mental-health": "Mental Health Providers",
      "/healthcare-teams/specialists": "Specialist Practices",
      "/healthcare-teams/telehealth": "Telehealth Providers",
      "/healthcare-teams/healthcare-organizations": "Healthcare Organizations",
      "/videos": "Video Hub",
      "/products": "Products",
      "/contact": "Contact",
      "/book-consultation": "Book a Consultation",
      "/privacy": "Privacy Policy",
      "/terms": "Terms of Use",
      "/verify": "Certificate Verification",
    };

    document.title = fullTitle;
    setOrCreateMeta('meta[name="description"]', "name", "description", description);
    setOrCreateMeta('meta[name="robots"]', "name", "robots", robots);
    setOrCreateMeta('meta[property="og:title"]', "property", "og:title", fullTitle);
    setOrCreateMeta('meta[property="og:description"]', "property", "og:description", description);
    setOrCreateMeta('meta[property="og:type"]', "property", "og:type", "website");
    setOrCreateMeta('meta[property="og:site_name"]', "property", "og:site_name", metadataBrandName);
    setOrCreateMeta('meta[property="og:url"]', "property", "og:url", currentUrl);
    setOrCreateMeta('meta[property="og:image"]', "property", "og:image", absoluteImage);
    setOrCreateMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setOrCreateMeta('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    setOrCreateMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setOrCreateMeta('meta[name="twitter:image"]', "name", "twitter:image", absoluteImage);
    setCanonical(window.location.pathname);

    upsertJsonLd("medlink-va-global", [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: metadataBrandName,
        url: origin,
        logo: new URL(clientAssets.logo, origin).href,
        email: site.contactEmail || "info@medlinkva.com",
        telephone: site.phone || "+256785724420",
        sameAs: [officialFacebookUrl, officialInstagramUrl],
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: metadataBrandName,
        url: origin,
      },
    ]);

    const pathname = window.location.pathname;

    if (pathname !== "/") {
      const breadcrumbLabel = pageLabelMap[pathname] ?? fullTitle.replace(` | ${metadataBrandName}`, "");

      upsertJsonLd("medlink-va-breadcrumbs", {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${origin}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: breadcrumbLabel,
            item: currentUrl,
          },
        ],
      });
    } else {
      upsertJsonLd("medlink-va-breadcrumbs", undefined);
    }

    upsertJsonLd("medlink-va-page", structuredData);
  }, [description, image, robots, site.brandName, structuredData, title]);

  return null;
}
