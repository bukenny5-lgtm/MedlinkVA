export type SeasonalThemeConfig = {
  enabled: boolean;
  start: string;
  end: string;
  announcement: string;
  animations: {
    lightGroupASeconds: number;
    lightGroupBSeconds: number;
    lightGroupCSeconds: number;
    snowfallMinSeconds: number;
    snowfallMaxSeconds: number;
  };
  features: {
    announcement: boolean;
    headerLights: boolean;
    homepageDecorations: boolean;
    snowfall: boolean;
    footerDecorations: boolean;
    logoAccessory: boolean;
  };
};

export const christmasTheme: SeasonalThemeConfig = {
  enabled: true,
  start: "2026-12-02T00:00:00+03:00",
  end: "2027-01-07T00:00:00+03:00",
  announcement: "Season's Greetings from MedLink VA! Wishing you a Merry Christmas and a prosperous New Year.",
  animations: {
    lightGroupASeconds: 2.8,
    lightGroupBSeconds: 3.5,
    lightGroupCSeconds: 4.2,
    snowfallMinSeconds: 6,
    snowfallMaxSeconds: 14,
  },
  features: {
    announcement: true,
    headerLights: true,
    homepageDecorations: true,
    snowfall: true,
    footerDecorations: true,
    logoAccessory: false,
  },
};

export function isChristmasThemeActive(now: number | Date, config: SeasonalThemeConfig = christmasTheme): boolean {
  if (!config.enabled) return false;
  const start = Date.parse(config.start);
  const end = Date.parse(config.end);
  const current = now instanceof Date ? now.getTime() : now;
  if (!Number.isFinite(start) || !Number.isFinite(end) || !Number.isFinite(current) || end <= start) return false;
  return current >= start && current < end;
}
