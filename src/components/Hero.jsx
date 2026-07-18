import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap.js";

export default function Hero() {
  const rootRef = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add(
      {
        desktop: "(min-width: 768px)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      ({ conditions }) => {
        if (conditions.reduce) return;

        gsap.timeline({ defaults: { ease: "power3.out" } })
          .from(".hero-eyebrow", { autoAlpha: 0, y: 18, duration: 0.7 })
          .from(".hero-title span", { autoAlpha: 0, yPercent: 110, duration: 1, stagger: 0.1 }, "-=0.35")
          .from(".hero-intro", { autoAlpha: 0, y: 22, duration: 0.75 }, "-=0.55")
          .from(".hero-actions", { autoAlpha: 0, y: 18, duration: 0.65 }, "-=0.45")
          .from(".hero-foot", { autoAlpha: 0, y: 14, duration: 0.65 }, "-=0.35");

        if (conditions.desktop) {
          gsap.to(".hero-media", {
            scale: 1.12,
            yPercent: 9,
            ease: "none",
            scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: 1.2 },
          });
          gsap.to(".hero-copy", {
            y: -72,
            autoAlpha: 0.2,
            ease: "none",
            scrollTrigger: { trigger: rootRef.current, start: "35% top", end: "bottom top", scrub: 1 },
          });
        }
      },
    );
    return () => media.revert();
  }, { scope: rootRef });

  return (
    <section className="hero" id="top" ref={rootRef} aria-labelledby="hero-title">
      <img
        className="hero-media"
        src="media/frame-01.webp"
        alt="A London construction site at sunrise"
        width="1672"
        height="942"
        fetchPriority="high"
      />
      <div className="hero-scrim" aria-hidden="true" />

      <div className="hero-copy shell">
        <p className="hero-eyebrow">London / Design / Build</p>
        <h1 className="hero-title" id="hero-title" aria-label="We build what tomorrow looks like.">
          <span aria-hidden="true">We build what</span>
          <span aria-hidden="true">tomorrow looks like.</span>
        </h1>
        <p className="hero-intro">
          A single construction partner for ambitious spaces, from first line to lasting landmark.
        </p>
        <div className="hero-actions">
          <a className="button button--gold" href="#journey">
            Explore the build <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a className="button button--outline" href="#contact">
            Discuss your project <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="hero-foot shell" aria-label="Core capabilities">
        <span>Commercial</span><i />
        <span>Residential</span><i />
        <span>Fit-out</span><i />
        <span>London & UK</span>
      </div>
    </section>
  );
}
