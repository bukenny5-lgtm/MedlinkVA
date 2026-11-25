import { LAUNCH_PROMOTION_NAME, LAUNCH_PROMOTION_PERCENT, LaunchPromotionCountdown, useLaunchPromotion } from "../../lib/launchPromotion";

export function LaunchPromotionBanner() {
  const { active } = useLaunchPromotion();
  if (!active) return null;
  return <div className="mx-3 rounded-2xl border border-brand-accent/20 bg-brand-sky/10 px-4 py-3 text-center text-sm text-brand-navy sm:mx-6"><span className="font-semibold">{LAUNCH_PROMOTION_NAME}:</span> Enjoy {LAUNCH_PROMOTION_PERCENT}% off selected trainings and products for 24 hours. <span className="ml-1 font-semibold text-brand-accent"><LaunchPromotionCountdown /></span></div>;
}
