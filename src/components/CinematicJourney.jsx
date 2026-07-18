import { useEffect, useRef, useState } from "react";
import { ArrowDown, Check } from "lucide-react";
import { chapters } from "../data.js";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap.js";

const VIDEO_END = 9.86;
const ROUTE_PATH = "M770 -60C920 90 755 210 845 340C935 465 760 560 845 690C935 825 770 885 835 1060";

export default function CinematicJourney() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const videoRefs = useRef([]);
  const targetTimesRef = useRef(chapters.map((chapter) => chapter.startTime ?? 0));
  const seekFramesRef = useRef(chapters.map(() => 0));
  const requestedLoadsRef = useRef(new Set());
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(() => new Set([0, 1]));
  const [ready, setReady] = useState(() => new Set());

  const ensureNearbyMedia = (index) => {
    setLoaded((current) => {
      const next = new Set(current);
      [index - 1, index, index + 1].forEach((value) => {
        if (value >= 0 && value < chapters.length) next.add(value);
      });
      return next.size === current.size ? current : next;
    });
  };

  const markReady = (index) => {
    setReady((current) => {
      if (current.has(index)) return current;
      const next = new Set(current);
      next.add(index);
      return next;
    });
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ensureNearbyMedia(0);
      },
      { rootMargin: "140% 0px" },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    loaded.forEach((index) => {
      if (requestedLoadsRef.current.has(index)) return;
      const video = videoRefs.current[index];
      if (!video?.getAttribute("src")) return;
      requestedLoadsRef.current.add(index);
      video.preload = "auto";
      video.load();
    });
  }, [loaded]);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add(
      {
        desktop: "(min-width: 768px)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      ({ conditions }) => {
        const layers = gsap.utils.toArray(".journey-layer");
        const copies = gsap.utils.toArray(".journey-copy");
        const routeReveal = rootRef.current.querySelector(".journey-route-reveal");

        if (conditions.reduce || !conditions.desktop) {
          gsap.set([...layers, ...copies], { clearProps: "all" });
          gsap.from(".mobile-chapter", {
            autoAlpha: 0,
            y: 28,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: ".journey-mobile", start: "top 75%", once: true },
          });
          return;
        }

        const playheads = chapters.map((chapter) => ({ time: chapter.startTime ?? 0 }));
        const listeners = [];

        const applyTargetTime = (index) => {
          seekFramesRef.current[index] = 0;
          const video = videoRefs.current[index];
          if (!video || video.readyState < 1) return;
          const startTime = chapters[index].startTime ?? 0;
          const nextTime = Math.min(Math.max(targetTimesRef.current[index], startTime), VIDEO_END);
          if (Math.abs(video.currentTime - nextTime) > 0.045) video.currentTime = nextTime;
        };

        const queueSeek = (index, time) => {
          targetTimesRef.current[index] = time;
          if (seekFramesRef.current[index]) return;
          seekFramesRef.current[index] = window.requestAnimationFrame(() => applyTargetTime(index));
        };

        videoRefs.current.forEach((video, index) => {
          if (!video) return;
          const onSeeked = () => {
            if (Math.abs(video.currentTime - targetTimesRef.current[index]) > 0.06) {
              queueSeek(index, targetTimesRef.current[index]);
            }
          };
          video.addEventListener("seeked", onSeeked);
          listeners.push([video, onSeeked]);
        });

        gsap.set(layers, { autoAlpha: 0 });
        gsap.set(layers[0], { autoAlpha: 1 });
        gsap.set(copies, { autoAlpha: 0, y: 34 });
        gsap.set(copies[0], { autoAlpha: 1, y: 0 });
        gsap.set(routeReveal, { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(".journey-track-fill", { scaleY: 0, transformOrigin: "top center" });

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * chapters.length * 1.12)}`,
            scrub: 1.15,
            pin: stageRef.current,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 1,
            onUpdate: (self) => {
              const index = Math.min(Math.floor(self.progress * chapters.length), chapters.length - 1);
              if (index !== activeRef.current) {
                activeRef.current = index;
                setActive(index);
                ensureNearbyMedia(index);
              }
              rootRef.current.style.setProperty("--journey-progress", self.progress.toFixed(4));
            },
          },
        });

        chapters.forEach((_, index) => {
          const at = index;
          timeline.to(playheads[index], {
            time: VIDEO_END,
            duration: 1,
            onUpdate: () => queueSeek(index, playheads[index].time),
          }, at);

          if (index > 0) {
            timeline.fromTo(copies[index],
              { autoAlpha: 0, y: 34 },
              { autoAlpha: 1, y: 0, duration: 0.12, ease: "power3.out" },
              at,
            );
          }

          if (index < chapters.length - 1) {
            timeline.to(copies[index], {
              autoAlpha: 0,
              y: -24,
              duration: 0.12,
              ease: "power2.in",
            }, at + 0.88);
            timeline.to(layers[index], { autoAlpha: 0, duration: 0.06 }, at + 0.94);
            timeline.fromTo(layers[index + 1],
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.06 },
              at + 0.94,
            );
          }
        });

        timeline.to(routeReveal, { strokeDashoffset: 0, duration: chapters.length }, 0);
        timeline.to(".journey-track-fill", { scaleY: 1, duration: chapters.length }, 0);

        return () => {
          listeners.forEach(([video, onSeeked]) => video.removeEventListener("seeked", onSeeked));
          seekFramesRef.current.forEach((frame) => frame && window.cancelAnimationFrame(frame));
        };
      },
    );

    return () => media.revert();
  }, { scope: rootRef });

  return (
    <section className="journey" id="journey" ref={rootRef} aria-labelledby="journey-heading">
      <h2 className="sr-only" id="journey-heading">From vision to completed landmark</h2>

      <div className="journey-stage" ref={stageRef}>
        <div className="journey-media" aria-hidden="true">
          {chapters.map((chapter, index) => (
            <div className={`journey-layer ${ready.has(index) ? "is-ready" : ""}`} key={chapter.number}>
              <img src={chapter.poster} alt="" width="1672" height="942" />
              <video
                ref={(node) => { videoRefs.current[index] = node; }}
                src={loaded.has(index) ? chapter.video : undefined}
                poster={chapter.poster}
                preload={loaded.has(index) ? "auto" : "none"}
                muted
                playsInline
                tabIndex="-1"
                onLoadedMetadata={(event) => {
                  const startTime = chapters[index].startTime ?? 0;
                  const targetTime = Math.max(targetTimesRef.current[index], startTime);
                  event.currentTarget.currentTime = Math.min(targetTime, VIDEO_END);
                }}
                onCanPlay={() => markReady(index)}
              />
            </div>
          ))}
          <div className="journey-scrim" />
          <div className="journey-grid" />
        </div>

        <svg className="journey-route" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <mask id="journey-route-mask" maskUnits="userSpaceOnUse" x="0" y="-80" width="1000" height="1160">
              <path className="journey-route-reveal" pathLength="1" d={ROUTE_PATH} />
            </mask>
          </defs>
          <path className="journey-route-base" d={ROUTE_PATH} />
          <path className="journey-route-path" d={ROUTE_PATH} mask="url(#journey-route-mask)" />
        </svg>

        <div className="journey-copy-stack shell">
          {chapters.map((chapter) => (
            <article className="journey-copy" key={chapter.number}>
              <p className="section-kicker">{chapter.number} / {chapter.label}</p>
              <h3>{chapter.title}</h3>
              <p>{chapter.body}</p>
              <span>{chapter.meta}</span>
            </article>
          ))}
        </div>

        <aside className="journey-tracker" aria-label="Construction journey progress">
          <div className="journey-track"><i className="journey-track-fill" /></div>
          {chapters.map((chapter, index) => (
            <button
              type="button"
              className={active === index ? "is-active" : ""}
              aria-label={`${chapter.number} ${chapter.label}`}
              aria-current={active === index ? "step" : undefined}
              key={chapter.number}
              onClick={() => {
                const trigger = ScrollTrigger.getAll().find((item) => item.trigger === rootRef.current);
                if (!trigger) return;
                const target = trigger.start + ((trigger.end - trigger.start) * index) / chapters.length + 4;
                window.scrollTo({ top: target, behavior: "smooth" });
              }}
            >
              <span>{chapter.number}</span><small>{chapter.label}</small>
            </button>
          ))}
        </aside>

        <div className="journey-scroll-hint" aria-hidden="true">
          <ArrowDown size={17} /><span>Scroll to build</span>
        </div>
      </div>

      <div className="journey-mobile shell">
        <p className="section-kicker">The build journey</p>
        {chapters.map((chapter) => (
          <article className="mobile-chapter" key={chapter.number}>
            <img src={chapter.poster} alt="" width="1672" height="942" loading="lazy" />
            <div>
              <span>{chapter.number} / {chapter.label}</span>
              <h3>{chapter.title}</h3>
              <p>{chapter.body}</p>
              <small><Check size={15} aria-hidden="true" /> {chapter.meta}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
