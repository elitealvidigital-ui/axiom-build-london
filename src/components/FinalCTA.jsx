import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap.js";

export default function FinalCTA() {
  const rootRef = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".final-media", { scale: 1.08 }, {
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: 1.2 },
      });
      gsap.from(".final-copy > *", {
        autoAlpha: 0,
        y: 32,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 58%", once: true },
      });
    });
    return () => media.revert();
  }, { scope: rootRef });

  return (
    <section className="final-cta" id="contact" ref={rootRef} aria-labelledby="final-title">
      <img className="final-media" src="media/frame-08.webp" alt="Completed premium London development at blue hour" width="1672" height="942" loading="lazy" />
      <div className="final-scrim" aria-hidden="true" />
      <div className="final-copy shell">
        <p className="section-kicker">Your next landmark</p>
        <h2 id="final-title">Build something that lasts.</h2>
        <p>Bring us the ambition. We will bring the clarity, craft and control to deliver it.</p>
        <a className="button button--gold" href="mailto:projects@axiombuild.co.uk">
          Discuss your project <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
