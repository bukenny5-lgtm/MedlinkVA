import { Link } from "react-router-dom";
import { useCmsBundle } from "../../lib/cms/SiteContentProvider";
import { resolveHomeContent } from "../../lib/cms/homeContent";
import { HomeSection } from "./HomeSection";
import { trackConsultationClick, trackEvent, trackHireMvaCtaClick } from "../../lib/analytics";
import { useChristmasTheme } from "../seasonal/ChristmasTheme";
import { ChristmasHeroDecorations } from "../seasonal/ChristmasHeroDecorations";
import { christmasTheme } from "../../config/seasonalTheme";

export function HeroSection() {
  const { hero } = resolveHomeContent(useCmsBundle());
  const seasonal = useChristmasTheme();

  return (
    <HomeSection className="bg-white pb-14 pt-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-16">
      <div className="relative">
      {seasonal.active && (christmasTheme.features.homepageDecorations || christmasTheme.features.snowfall) ? <ChristmasHeroDecorations decorations={christmasTheme.features.homepageDecorations} snowfall={christmasTheme.features.snowfall} /> : null}
      <div className="relative z-[3] grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-8">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-accent">{hero.eyebrow}</p>
            <h1 className="max-w-2xl heading-hero">
              {hero.title}
            </h1>
            <p className="max-w-2xl text-base leading-8 text-brand-charcoal/80 sm:text-lg">
              {hero.description}
            </p>
          </div>

          <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
            <Link to={hero.primaryCta.to} className="btn-primary" onClick={() => trackEvent("homepage_training_path_click", { destination_type: "training", placement: "hero" })}>
              {hero.primaryCta.label}
            </Link>
            <Link to={hero.secondaryCta.to} className="btn-secondary" onClick={() => { trackEvent("homepage_hire_path_click", { destination_type: "hire_mva", placement: "hero" }); trackHireMvaCtaClick(hero.secondaryCta.label, hero.secondaryCta.to, "homepage_hero"); }}>
              {hero.secondaryCta.label}
            </Link>
          </div>

          <Link to={hero.consultationCta.to} className="inline-flex min-h-11 items-center font-semibold text-brand-accent underline underline-offset-4 hover:text-brand-navy" onClick={() => trackConsultationClick(hero.consultationCta.label, hero.consultationCta.to, "homepage_hero")}>
            {hero.consultationCta.label}
          </Link>

          <div className="flex flex-wrap gap-3">
            {hero.supportLine.map((item) => (
              <span
                key={item}
                className="rounded-full border border-brand-border bg-brand-muted/70 px-4 py-2 text-sm font-medium text-brand-navy"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-brand-sky/10 blur-3xl" />
          <figure className="surface-card overflow-hidden">
              <img
              src={hero.image}
              alt={hero.imageAlt}
              className="aspect-[4/3] w-full lg:aspect-[4/5] object-cover object-center"
              width="1200"
              height="1500"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>
      </div>
      </div>
    </HomeSection>
  );
}
