import { useEffect, useRef, useState } from "react";
import { trackEvent } from "../../lib/analytics";

type LiteYouTubeVideoProps = { videoId?: string; poster: string; title: string; analyticsName: string; page: string; audience: string };

export function LiteYouTubeVideo({ videoId, poster, title, analyticsName, page, audience }: LiteYouTubeVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const impressionSent = useRef(false);
  const normalizedVideoId = videoId?.trim();

  useEffect(() => {
    const element = sectionRef.current;
    if (!element || impressionSent.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || impressionSent.current) return;
      impressionSent.current = true;
      trackEvent("video_impression", { video_name: analyticsName, page, video_provider: "youtube", audience });
      observer.disconnect();
    }, { threshold: 0.4 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [analyticsName, audience, page]);

  function playVideo() {
    if (!normalizedVideoId || isPlaying) return;
    setIsPlaying(true);
    trackEvent("video_play", { video_name: analyticsName, page, video_provider: "youtube", audience });
  }

  return <div ref={sectionRef} className="surface-card overflow-hidden bg-brand-navy p-2"><div className="relative aspect-[9/16] overflow-hidden rounded-[1.15rem] bg-brand-navy">
    {isPlaying && normalizedVideoId ? <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(normalizedVideoId)}?autoplay=1&playsinline=1&rel=0&modestbranding=1`} title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /> : <>
      <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" decoding="async" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/15 to-brand-navy/20" aria-hidden="true" />
      <div className="absolute inset-x-5 bottom-5 text-white"><p className="max-w-[13rem] text-sm font-semibold leading-6">Watch: {title}</p></div>
      <button type="button" className="absolute left-1/2 top-1/2 z-10 inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-accent shadow-lg transition hover:bg-brand-sky focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy disabled:cursor-not-allowed disabled:bg-white/75 disabled:text-brand-accent/70" onClick={playVideo} disabled={!normalizedVideoId} aria-label={normalizedVideoId ? `Play video: ${title}` : "Video preview currently unavailable"}><span aria-hidden="true" className="ml-1 text-xl">▶</span></button>
    </>}
  </div></div>;
}
