import { createContext, useContext, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { christmasTheme, isChristmasThemeActive } from "../../config/seasonalTheme";
import { ChristmasAnnouncement } from "./ChristmasAnnouncement";
import "./christmas-theme.css";

type SeasonalContextValue = { active: boolean; visible: boolean };
const SeasonalContext = createContext<SeasonalContextValue>({ active: false, visible: true });
export const useChristmasTheme = () => useContext(SeasonalContext);

export function ChristmasTheme({ children }: { children: ReactNode }) {
  const [now, setNow] = useState(() => Date.now());
  const [visible, setVisible] = useState(() => typeof document === "undefined" || !document.hidden);
  const active = isChristmasThemeActive(now);

  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const onVisibility = () => { setVisible(!document.hidden); refresh(); };
    document.addEventListener("visibilitychange", onVisibility);
    const start = Date.parse(christmasTheme.start);
    const end = Date.parse(christmasTheme.end);
    const boundary = now < start ? start : now < end ? end : null;
    const timer = boundary === null ? undefined : window.setTimeout(refresh, Math.max(0, boundary - now + 25));
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [now]);

  return (
    <SeasonalContext.Provider value={{ active, visible }}>
      <div className={visible ? undefined : "seasonal-page-hidden"} style={{
        "--christmas-light-group-a": `${christmasTheme.animations.lightGroupASeconds}s`,
        "--christmas-light-group-b": `${christmasTheme.animations.lightGroupBSeconds}s`,
        "--christmas-light-group-c": `${christmasTheme.animations.lightGroupCSeconds}s`,
      } as CSSProperties}>
        {active && christmasTheme.features.announcement ? <ChristmasAnnouncement message={christmasTheme.announcement} /> : null}
        {children}
      </div>
    </SeasonalContext.Provider>
  );
}
