import { useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap.js";

export default function PrecisionSection() {
  const rootRef = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".precision-copy > *", {
        autoAlpha: 0,
        y: 40,
        stagger: 0.12,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 68%", once: true },
      });
      gsap.fromTo(".precision-image img", { scale: 1.08 }, {
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: ".precision-image", start: "top bottom", end: "bottom top", scrub: 1.2 },
      });
      gsap.fromTo(".blueprint-path", { strokeDashoffset: 1100 }, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top 65%", end: "bottom 45%", scrub: 1 },
      });
    });
    return () => media.revert();
  }, { scope: rootRef });

  return (
    <section className="precision" id="approach" ref={rootRef} aria-labelledby="precision-title">
      <svg className="precision-blueprint" viewBox="0 0 1200 760" aria-hidden="true">
        <path className="blueprint-path" pathLength="1100" d="M-80 620H180V470H350V565H520V285H740V395H930V170H1280" />
        <path d="M40 90H260V220H460M820 690V520H1070V345H1220" />
      </svg>
      <div className="precision-grid shell">
        <div className="precision-copy">
          <p className="section-kicker">02 / Precision</p>
          <h2 id="precision-title">Every landmark begins with a line.</h2>
          <p>
            Before concrete is poured, certainty is designed in. We align ambition, programme and delivery so every decision has a clear purpose.
          </p>
          <a className="text-link" href="#expertise">
            Our integrated approach <ArrowDownRight size={18} aria-hidden="true" />
          </a>
        </div>
        <figure className="precision-image">
          <img
            src="media/master-building.webp"
            alt="A completed mixed-use London building with construction works in progress"
            width="1672"
            height="942"
            loading="lazy"
          />
          <figcaption><span>Concept</span><span>Coordination</span><span>Delivery</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
