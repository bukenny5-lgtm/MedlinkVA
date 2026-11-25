import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export const LAUNCH_PROMOTION_NAME = "MedLink VA Launch Offer";
export const LAUNCH_PROMOTION_PERCENT = 5;

export type LaunchPromotionState = {
  enabled: boolean;
  preview: boolean;
  start: number | null;
  end: number | null;
  active: boolean;
  remainingMs: number;
};

function envBoolean(value: unknown) { return value === "true"; }

function readConfig() {
  const enabled = envBoolean(import.meta.env.VITE_LAUNCH_PROMOTION_ENABLED);
  const preview = envBoolean(import.meta.env.VITE_LAUNCH_PROMOTION_PREVIEW);
  const start = Date.parse(typeof import.meta.env.VITE_LAUNCH_PROMOTION_START === "string" ? import.meta.env.VITE_LAUNCH_PROMOTION_START.trim() : "");
  const configuredEnd = Date.parse(typeof import.meta.env.VITE_LAUNCH_PROMOTION_END === "string" ? import.meta.env.VITE_LAUNCH_PROMOTION_END.trim() : "");
  const end = Number.isFinite(configuredEnd) ? configuredEnd : Number.isFinite(start) ? start + 24 * 60 * 60 * 1000 : Number.NaN;
  return { enabled, preview, start, end };
}

export function getLaunchPromotionState(now = Date.now()): LaunchPromotionState {
  const config = readConfig();
  const validSchedule = Number.isFinite(config.start) && Number.isFinite(config.end) && config.end > config.start;
  const active = config.preview || (config.enabled && validSchedule && now >= config.start && now < config.end);
  const remainingMs = active ? config.preview ? (validSchedule && config.end > now ? config.end - now : 24 * 60 * 60 * 1000) : validSchedule ? Math.max(0, config.end - now) : 0 : 0;
  return { enabled: config.enabled, preview: config.preview, start: validSchedule ? config.start : null, end: validSchedule ? config.end : null, active, remainingMs };
}

export function isLaunchPromotionActive(now = Date.now()) { return getLaunchPromotionState(now).active; }

export function getLaunchDiscountedPrice(basePrice: number) {
  return Number.isFinite(basePrice) && basePrice > 0 ? Math.round(basePrice * (1 - LAUNCH_PROMOTION_PERCENT / 100) * 100) / 100 : basePrice;
}

export function getEligibleNumericPrice(label?: string, numericPrice?: number) {
  if (typeof numericPrice === "number" && Number.isFinite(numericPrice) && numericPrice > 0) return numericPrice;
  if (!label || !/^\s*[$€£]?\s*\d+(?:\.\d{1,2})?\s*$/.test(label)) return null;
  const value = Number(label.replace(/[^\d.]/g, ""));
  return Number.isFinite(value) && value > 0 ? value : null;
}

export function formatLaunchPrice(value: number, original: string) {
  const currency = original.trim().match(/^([$€£])/u)?.[1] ?? "$";
  return `${currency}${value.toFixed(2)}`;
}

const PromotionContext = createContext<LaunchPromotionState>(getLaunchPromotionState());

export function LaunchPromotionProvider({ children }: { children: ReactNode }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(timer); }, []);
  const state = useMemo(() => getLaunchPromotionState(now), [now]);
  return <PromotionContext.Provider value={state}>{children}</PromotionContext.Provider>;
}

export function useLaunchPromotion() { return useContext(PromotionContext); }

export function formatLaunchPromotionRemaining(remainingMs: number) {
  const totalMinutes = Math.max(0, Math.ceil(remainingMs / 60000));
  return `${Math.floor(totalMinutes / 60)}h ${(totalMinutes % 60).toString().padStart(2, "0")}m`;
}

export function LaunchPromotionCountdown() {
  const { active, remainingMs } = useLaunchPromotion();
  if (!active) return null;
  const label = `Launch offer ends in ${formatLaunchPromotionRemaining(remainingMs)}`;
  return <span aria-live="polite" aria-label={label}>{label}</span>;
}
