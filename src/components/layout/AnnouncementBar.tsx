import { useCallback, useEffect, useMemo, useRef, useState, type FocusEvent, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { getActiveAnnouncements, getAnnouncementLifecycleBoundaries, type ActiveAnnouncement } from "../../content/announcements";
import { activeCareerDevelopmentIntake, isCareerDevelopmentRegistrationOpen } from "../../content/careerDevelopment";
import { isMasterclassRegistrationOpen, isMasterclassWebinarPast } from "../../content/upcomingTraining";
import { trackEvent } from "../../lib/analytics";

const ANNOUNCEMENT_DWELL_MS = 6_000;
const ANNOUNCEMENT_FADE_MS = 300;
const MAX_TIMEOUT_MS = 2_000_000_000;

type TransitionState = "visible" | "out" | "entering";

export function AnnouncementBar() {
  const location = useLocation();
  const [now, setNow] = useState(() => new Date());
  const [currentId, setCurrentId] = useState<string | null>(() => getActiveAnnouncements(new Date())[0]?.id ?? null);
  const [transitionState, setTransitionState] = useState<TransitionState>("visible");
  const [explicitlyPaused, setExplicitlyPaused] = useState(false);
  const [pointerWithin, setPointerWithin] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [tabVisible, setTabVisible] = useState(() => typeof document === "undefined" || !document.hidden);
  const [reducedMotion, setReducedMotion] = useState(false);
  const changeTimerRef = useRef<number | undefined>(undefined);
  const enterFrameRef = useRef<number | undefined>(undefined);
  const enterFrameSecondRef = useRef<number | undefined>(undefined);
  const seenImpressionsRef = useRef(new Set<string>());

  const activeAnnouncements = useMemo(() => getActiveAnnouncements(now), [now]);
  const activeKey = activeAnnouncements.map((announcement) => announcement.id).join("|");
  const currentIndex = activeAnnouncements.findIndex((announcement) => announcement.id === currentId);
  const visibleIndex = currentIndex >= 0 ? currentIndex : 0;
  const announcement = activeAnnouncements[visibleIndex];
  const activeAnnouncementsRef = useRef(activeAnnouncements);
  activeAnnouncementsRef.current = activeAnnouncements;

  const clearTransitionTimers = useCallback(() => {
    if (changeTimerRef.current !== undefined) window.clearTimeout(changeTimerRef.current);
    if (enterFrameRef.current !== undefined) window.cancelAnimationFrame(enterFrameRef.current);
    if (enterFrameSecondRef.current !== undefined) window.cancelAnimationFrame(enterFrameSecondRef.current);
    changeTimerRef.current = undefined;
    enterFrameRef.current = undefined;
    enterFrameSecondRef.current = undefined;
  }, []);

  const showAnnouncement = useCallback((nextId: string) => {
    if (nextId === currentId) return;
    clearTransitionTimers();
    if (reducedMotion) {
      setCurrentId(nextId);
      setTransitionState("visible");
      return;
    }

    setTransitionState("out");
    changeTimerRef.current = window.setTimeout(() => {
      const currentActive = activeAnnouncementsRef.current;
      const nextActiveId = currentActive.some((item) => item.id === nextId) ? nextId : currentActive[0]?.id ?? null;
      setCurrentId(nextActiveId);
      setTransitionState("entering");
      enterFrameRef.current = window.requestAnimationFrame(() => {
        enterFrameSecondRef.current = window.requestAnimationFrame(() => setTransitionState("visible"));
      });
    }, ANNOUNCEMENT_FADE_MS);
  }, [clearTransitionTimers, currentId, reducedMotion]);

  useEffect(() => {
    const refresh = () => setNow(new Date());
    const onVisibilityChange = () => {
      setTabVisible(!document.hidden);
      refresh();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const nowMs = now.getTime();
    const nextBoundary = getAnnouncementLifecycleBoundaries()
      .map((boundary) => new Date(boundary).getTime())
      .filter((boundary) => Number.isFinite(boundary) && boundary > nowMs)
      .sort((left, right) => left - right)[0];
    const timer = nextBoundary === undefined
      ? undefined
      : window.setTimeout(refresh, Math.min(nextBoundary - nowMs + 25, MAX_TIMEOUT_MS));

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [now]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (activeAnnouncements.length && !activeAnnouncements.some((item) => item.id === currentId)) {
      clearTransitionTimers();
      setCurrentId(activeAnnouncements[0].id);
      setTransitionState("visible");
    }
    if (!activeAnnouncements.length) {
      clearTransitionTimers();
      setCurrentId(null);
      setTransitionState("visible");
    }
  }, [activeKey, activeAnnouncements, clearTransitionTimers, currentId]);

  useEffect(() => {
    if (reducedMotion) {
      clearTransitionTimers();
      setTransitionState("visible");
    }
  }, [clearTransitionTimers, reducedMotion]);

  const temporarilyPaused = pointerWithin || focusWithin || !tabVisible;
  const rotationPaused = explicitlyPaused || temporarilyPaused || reducedMotion;

  useEffect(() => {
    if (activeAnnouncements.length < 2 || rotationPaused || transitionState !== "visible" || !currentId) return;
    const timer = window.setTimeout(() => {
      const items = activeAnnouncementsRef.current;
      if (items.length < 2) return;
      const index = items.findIndex((item) => item.id === currentId);
      showAnnouncement(items[(index + 1 + items.length) % items.length].id);
    }, ANNOUNCEMENT_DWELL_MS);
    return () => window.clearTimeout(timer);
  }, [activeKey, currentId, rotationPaused, showAnnouncement, transitionState]);

  useEffect(() => () => clearTransitionTimers(), [clearTransitionTimers]);

  useEffect(() => {
    if (!announcement) return;
    const impressionKey = `${location.pathname}:${announcement.id}`;
    if (seenImpressionsRef.current.has(impressionKey)) return;
    seenImpressionsRef.current.add(impressionKey);
    trackEvent("announcement_view", {
      announcement_id: announcement.id,
      announcement_category: announcement.category,
      related_event_id: announcement.relatedEventId,
      announcement_position: visibleIndex + 1,
      page_path: location.pathname,
      action_type: announcement.actionType ?? "none",
    });
  }, [announcement, location.pathname, visibleIndex]);

  if (!announcement) return null;

  const mobileActionLabel = (item: ActiveAnnouncement) => {
    if (item.mobileActionLabel) return item.mobileActionLabel;
    const compactLabels: Record<string, string> = {
      "Register Now": "Register",
      "View Training": "View",
      "Enrol & Pay": "Enrol",
      "Learn More": "Details",
      "Book a Consultation": "Book",
      "View Event Details": "View",
      "View Programme": "View",
    };
    return compactLabels[item.actionLabel ?? ""] ?? "Open";
  };

  const actionAccessibleLabel = (item: ActiveAnnouncement) =>
    item.actionLabel === "Enrol & Pay"
      ? `Enrol and pay for ${item.title}`
      : `${item.actionLabel === "Register Now" ? "Register" : item.actionLabel} for ${item.title}`;

  const trackAnnouncementClick = (event: MouseEvent<HTMLAnchorElement>, item: ActiveAnnouncement) => {
    const currentTime = new Date();
    if (currentTime.getTime() >= new Date(item.expiresAt).getTime()) {
      event.preventDefault();
      setNow(currentTime);
      return;
    }
    if (item.category === "programme" && item.actionUrl === activeCareerDevelopmentIntake.registrationUrl) {
      const registrationOpen = isCareerDevelopmentRegistrationOpen(currentTime);
      if (!registrationOpen) {
        event.preventDefault();
        setNow(currentTime);
        return;
      }
    } else if (item.actionLabel === "Register Now") {
      const registrationOpen = item.category === "masterclass"
        ? isMasterclassRegistrationOpen(currentTime) && !isMasterclassWebinarPast(currentTime)
        : item.category === "programme" && isCareerDevelopmentRegistrationOpen(currentTime);
      if (!registrationOpen) {
        event.preventDefault();
        setNow(currentTime);
        return;
      }
    }
    trackEvent("announcement_click", {
      announcement_id: item.id,
      announcement_category: item.category,
      related_event_id: item.relatedEventId,
      announcement_position: visibleIndex + 1,
      page_path: location.pathname,
      action_type: item.actionType ?? "none",
      destination_type: item.category === "programme" && item.actionLabel === "Enrol & Pay" ? "external_checkout" : undefined,
    });
  };

  const onBlurCapture = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusWithin(false);
  };

  const changeManually = (direction: -1 | 1) => {
    if (activeAnnouncements.length < 2) return;
    const nextIndex = (visibleIndex + direction + activeAnnouncements.length) % activeAnnouncements.length;
    showAnnouncement(activeAnnouncements[nextIndex].id);
  };

  const messageStateClass = transitionState === "visible"
    ? "translate-y-0 opacity-100"
    : "translate-y-1 opacity-0";

  return (
    <aside
      className="border-y border-[#E9D69D] bg-[#FFF1C9] text-brand-navy"
      aria-label="MedLink VA announcements"
      onMouseEnter={() => setPointerWithin(true)}
      onMouseLeave={() => setPointerWithin(false)}
      onFocusCapture={() => setFocusWithin(true)}
      onBlurCapture={onBlurCapture}
    >
      <div className="mx-auto grid w-full max-w-[90rem] grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2 gap-y-1 px-3 py-1.5 sm:px-3 md:min-h-14 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-3 md:gap-y-2 md:px-6 md:py-2 lg:px-8">
        <div className="col-start-1 row-start-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.02em] md:gap-2 md:text-sm md:tracking-[0.1em]">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-brand-accent md:h-5 md:w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 11v2a2 2 0 0 0 2 2h2l3 5h2l-2-5.5L20 18V6L10 9H5a2 2 0 0 0-2 2Z" />
            <path strokeLinecap="round" d="M7 15v3" />
          </svg>
          <span className="whitespace-nowrap">Announcement {visibleIndex + 1}/{activeAnnouncements.length}</span>
        </div>

        <div className="col-start-1 col-span-2 row-start-2 min-w-0 md:col-start-2 md:col-span-1 md:row-start-1 md:min-h-10" aria-live="off" aria-atomic="true">
          <div
            className={`flex min-h-0 flex-col items-start gap-y-0.5 transition-[opacity,transform] ease-out motion-reduce:transition-none md:min-h-10 md:flex-row md:flex-wrap md:items-center md:gap-x-2 md:gap-y-0.5 ${messageStateClass}`}
            style={{ transitionDuration: `${ANNOUNCEMENT_FADE_MS}ms` }}
          >
            <strong className="text-[13px] font-bold leading-[1.3] md:text-[0.9375rem] md:leading-5">{announcement.title}</strong>
            <span className="text-[12px] leading-[1.35] text-brand-charcoal md:hidden">{announcement.mobileMessage ?? announcement.message}</span>
            <span className="hidden text-[0.9375rem] leading-5 text-brand-charcoal md:inline">{announcement.message}</span>
          </div>
        </div>

        <div className="col-start-2 col-span-1 row-start-1 flex min-h-11 max-w-full flex-wrap items-center justify-end gap-1 md:col-start-3 md:row-start-1 md:gap-1.5">
          <div
            className={`flex shrink-0 flex-wrap items-center justify-end gap-1.5 transition-[opacity,transform] ease-out motion-reduce:transition-none md:flex-nowrap ${messageStateClass}`}
            style={{ transitionDuration: `${ANNOUNCEMENT_FADE_MS}ms` }}
            aria-hidden={transitionState === "out"}
          >
            {announcement.actionUrl && announcement.actionLabel ? announcement.actionType === "internal" ? (
              <Link
                to={announcement.actionUrl}
                tabIndex={transitionState === "out" ? -1 : undefined}
                className="btn-primary min-h-11 whitespace-nowrap px-2.5 py-1.5 text-xs md:px-4 md:py-2 md:text-sm"
                onClick={(event) => trackAnnouncementClick(event, announcement)}
                aria-label={actionAccessibleLabel(announcement)}
              >
                <span className="md:hidden">{mobileActionLabel(announcement)}</span>
                <span className="hidden md:inline">{announcement.actionLabel}</span>
              </Link>
            ) : (
              <a
                href={announcement.actionUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={transitionState === "out" ? -1 : undefined}
                className="btn-primary min-h-11 whitespace-nowrap px-2.5 py-1.5 text-xs md:px-4 md:py-2 md:text-sm"
                onClick={(event) => trackAnnouncementClick(event, announcement)}
                aria-label={actionAccessibleLabel(announcement)}
              >
                <span className="md:hidden">{mobileActionLabel(announcement)}</span>
                <span className="hidden md:inline">{announcement.actionLabel}</span><span aria-hidden="true"> ↗</span>
              </a>
            ) : announcement.statusLabel ? (
              <span className="rounded-full border border-brand-navy/20 bg-white/70 px-2 py-1 text-xs font-semibold text-brand-navy md:px-3 md:py-2 md:text-sm">{announcement.statusLabel}</span>
            ) : null}
          </div>

          {activeAnnouncements.length > 1 ? (
            <div className="flex shrink-0 flex-nowrap items-center gap-1.5">
              <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-brand-navy/20 bg-white/70 text-lg font-semibold text-brand-navy transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent" aria-label="Previous announcement" onClick={() => changeManually(-1)}>‹</button>
              <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-brand-navy/20 bg-white/70 text-lg font-semibold text-brand-navy transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent" aria-label="Next announcement" onClick={() => changeManually(1)}>›</button>
              {!reducedMotion ? (
                <button
                  type="button"
                  className="grid h-11 w-11 place-items-center rounded-full border border-brand-navy/20 bg-white/70 px-2 text-xs font-semibold text-brand-navy transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent md:flex md:w-auto md:min-h-11 md:items-center md:px-3"
                  aria-label={explicitlyPaused ? "Resume announcements" : "Pause announcements"}
                  onClick={() => setExplicitlyPaused((paused) => !paused)}
                >
                  <svg viewBox="0 0 20 20" className="h-4 w-4 md:hidden" fill="currentColor" aria-hidden="true">
                    {explicitlyPaused ? <path d="M6 4.5v11l9-5.5z" /> : <path d="M5.5 4h3v12h-3zm6 0h3v12h-3z" />}
                  </svg>
                  <span className="hidden md:inline">{explicitlyPaused ? "Resume" : "Pause"}</span>
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
