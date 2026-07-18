import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "../data.js";
import { gsap, useGSAP } from "../lib/gsap.js";

export default function ExpertiseSection() {
  const rootRef = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".expertise-heading > *", {
        autoAlpha: 0,
        y: 36,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 70%", once: true },
      });
      gsap.from(".service-row", {
        autoAlpha: 0,
        y: 24,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ".services-list", start: "top 75%", once: true },
      });
    });
    return () => media.revert();
  }, { scope: rootRef });

  return (
    <section className="expertise" id="expertise" ref={rootRef} aria-labelledby="expertise-title">
      <div className="expertise-grid shell">
        <header className="expertise-heading">
          <p className="section-kicker">One team / Every stage</p>
          <h2 id="expertise-title">Built around certainty.</h2>
          <p>Strategy, delivery and detail stay connected under one accountable construction partner.</p>
          <a className="text-link" href="#contact">Start a conversation <ArrowUpRight size={18} aria-hidden="true" /></a>
        </header>

        <div className="services-list">
          {services.map(([number, title, body]) => (
            <article className="service-row" key={number}>
              <span>{number}</span>
              <div><h3>{title}</h3><p>{body}</p></div>
              <ArrowUpRight size={20} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>

      <div className="commitments shell" aria-label="Delivery commitments">
        <div><strong>Clear</strong><span>Reporting</span></div>
        <div><strong>Single</strong><span>Accountability</span></div>
        <div><strong>Safety</strong><span>Led delivery</span></div>
        <div><strong>Quality</strong><span>Without compromise</span></div>
      </div>
    </section>
  );
}
