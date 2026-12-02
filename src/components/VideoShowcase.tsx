"use client";
import { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import { trackEvent } from "@/lib/analytics";
import ShaderBackground from "./ui/shader-background";
import { btn } from "./buttonStyles";
import { CtaLink } from "./ui";

export function VideoShowcase() {
  const [revealRef, revealed] = useInView<HTMLDivElement>({ threshold: 0.3, rootMargin: "0px 0px -80px 0px", triggerOnce: true });
  const [watchRef, visible] = useInView<HTMLDivElement>({ threshold: 0.05, rootMargin: "0px", triggerOnce: false });
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    if (revealed) trackEvent("video_showcase_revealed");
  }, [revealed]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (visible && revealed && !reduce) {
      v.play().catch(() => {});
    } else if (!visible) {
      v.pause();
    }
  }, [visible, revealed]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    trackEvent("video_play_interaction");
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section id="video-showcase" aria-labelledby="video-title" className="on-dark relative isolate overflow-hidden bg-navy py-16 text-slate-300 md:py-24">
      <ShaderBackground className="-z-20" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy/60" />
      <div className="mx-auto max-w-[1200px] px-6 text-center">
        <h2 id="video-title" className="!text-white">מבט מקרוב על העבודה שלנו</h2>
        <p className="mx-auto mt-3 max-w-2xl">סדר בתשתיות, דיוק טכני וטיפול יסודי בכל תקלה — כך נראים שירותי המחשוב של Rom Advanced Services בפועל.</p>
        <div ref={revealRef} data-reveal data-revealed={revealed ? "true" : "false"} className="mx-auto mt-10 max-w-4xl md:max-w-[90%] lg:max-w-4xl">
          <div ref={watchRef} className="relative aspect-video overflow-hidden rounded-2xl border border-slate-700 bg-black shadow-2xl">
            <video
              ref={videoRef}
              className="size-full object-cover"
              preload="metadata"
              playsInline
              muted={muted}
              loop
              poster="/images/video-poster.jpg"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              aria-label="סרטון: מבט על העבודה של Rom Advanced Services"
            >
              <source src="/videos/video.mp4" type="video/mp4" />
            </video>
            <div className="absolute bottom-3 end-3 flex gap-2">
              <button type="button" onClick={toggle} aria-label="הפעל/השהה סרטון" className="grid size-11 place-items-center rounded-full bg-navy/80 text-white hover:bg-navy">
                {playing ? <Pause aria-hidden="true" className="size-5" /> : <Play aria-hidden="true" className="size-5" />}
              </button>
              <button type="button" onClick={() => setMuted((m) => !m)} aria-label="הפעל/השתק שמע" aria-pressed={!muted} className="grid size-11 place-items-center rounded-full bg-navy/80 text-white hover:bg-navy">
                {muted ? <VolumeX aria-hidden="true" className="size-5" /> : <Volume2 aria-hidden="true" className="size-5" />}
              </button>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <CtaLink className={btn.primary} event="cta_hero_primary_click" props={{ location: "video" }}>צריכים פתרון דומה? דברו איתנו</CtaLink>
        </div>
      </div>
    </section>
  );
}
