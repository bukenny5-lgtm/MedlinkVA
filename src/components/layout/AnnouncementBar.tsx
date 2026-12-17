import { useCallback, useEffect, useMemo, useRef, useState, type FocusEvent, type MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { getActiveAnnouncements, getAnnouncementLifecycleBoundaries, type ActiveAnnouncement } from "../../content/announcements";
import { isCareerDevelopmentRegistrationOpen } from "../../content/careerDevelopment";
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

  const trackAnnouncementClick = (event: MouseEvent<HTMLAnchorElement>, item: ActiveAnnouncement) => {
    const currentTime = new Date();
    if (currentTime.getTime() >= new Date(item.expiresAt).getTime()) {
      event.preventDefault();
      setNow(currentTime);
      return;
    }
    if (item.actionLabel === "Register Now") {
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
      <div className="mx-auto grid min-h-14 w-full max-w-[90rem] grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 px-4 py-2 sm:px-6 md:grid-cols-[auto_minmax(0,1fr)_auto] lg:px-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] sm:text-sm">
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-brand-accent" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 11v2a2 2 0 0 0 2 2h2l3 5h2l-2-5.5L20 18V6L10 9H5a2 2 0 0 0-2 2Z" />
            <path strokeLinecap="round" d="M7 15v3" />
          </svg>
          <span className="whitespace-nowrap">Announcement {visibleIndex + 1}/{activeAnnouncements.length}</span>
        </div>

        <div className="min-w-0 md:min-h-10" aria-live="off" aria-atomic="true">
          <div
            className={`flex min-h-10 flex-wrap items-center gap-x-2 gap-y-0.5 transition-[opacity,transform] ease-out motion-reduce:transition-none ${messageStateClass}`}
            style={{ transitionDuration: `${ANNOUNCEMENT_FADE_MS}ms` }}
          >
            <strong className="text-sm font-bold leading-5 sm:text-[0.9375rem]">{announcement.title}</strong>
            <span className="text-sm leading-5 text-brand-charcoal sm:text-[0.9375rem]">{announcement.message}</span>
          </div>
        </div>

        <div className="col-span-2 flex min-h-11 flex-wrap items-center justify-end gap-1.5 md:col-span-1">
          <div
            className={`flex flex-wrap items-center justify-end gap-1.5 transition-[opacity,transform] ease-out motion-reduce:transition-none ${messageStateClass}`}
            style={{ transitionDuration: `${ANNOUNCEMENT_FADE_MS}ms` }}
            aria-hidden={transitionState === "out"}
          >
            {announcement.actionUrl && announcement.actionLabel ? announcement.actionType === "internal" ? (
              <Link
                to={announcement.actionUrl}
                tabIndex={transitionState === "out" ? -1 : undefined}
                className="btn-primary min-h-11 whitespace-nowrap px-4 py-2 text-sm"
                onClick={(event) => trackAnnouncementClick(event, announcement)}
              >
                {announcement.actionLabel}
              </Link>
            ) : (
              <a
                href={announcement.actionUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={transitionState === "out" ? -1 : undefined}
                className="btn-primary min-h-11 whitespace-nowrap px-4 py-2 text-sm"
                onClick={(event) => trackAnnouncementClick(event, announcement)}
              >
                {announcement.actionLabel}<span aria-hidden="true"> ↗</span>
              </a>
            ) : announcement.statusLabel ? (
              <span className="rounded-full border border-brand-navy/20 bg-white/70 px-3 py-2 text-sm font-semibold text-brand-navy">{announcement.statusLabel}</span>
            ) : null}
          </div>

          {activeAnnouncements.length > 1 ? (
            <>
              <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-brand-navy/20 bg-white/70 text-lg font-semibold text-brand-navy transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent" aria-label="Previous announcement" onClick={() => changeManually(-1)}>‹</button>
              <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-brand-navy/20 bg-white/70 text-lg font-semibold text-brand-navy transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent" aria-label="Next announcement" onClick={() => changeManually(1)}>›</button>
              {!reducedMotion ? (
                <button
                  type="button"
                  className="min-h-11 rounded-full border border-brand-navy/20 bg-white/70 px-3 text-xs font-semibold text-brand-navy transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                  aria-label={explicitlyPaused ? "Resume announcements" : "Pause announcements"}
                  onClick={() => setExplicitlyPaused((paused) => !paused)}
                >
                  {explicitlyPaused ? "Resume" : "Pause"}
                </button>
              ) : null}
            </>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
