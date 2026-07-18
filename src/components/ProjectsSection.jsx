import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap.js";

const projects = [
  { image: "media/frame-03.webp", name: "Civic Quarter", type: "Structure / Mixed use", className: "project--wide" },
  { image: "media/frame-04.webp", name: "Weston House", type: "Facade / Commercial", className: "" },
  { image: "media/frame-05.webp", name: "The Atrium", type: "Interior / Hospitality", className: "" },
  { image: "media/frame-07.webp", name: "Harbour Court", type: "Completion / Residential", className: "project--wide" },
];

export default function ProjectsSection() {
  const rootRef = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray(".project").forEach((project) => {
        gsap.from(project, {
          autoAlpha: 0,
          y: 36,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: project, start: "top 78%", once: true },
        });
        gsap.fromTo(project.querySelector("img"), { scale: 1.08 }, {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: project, start: "top bottom", end: "bottom top", scrub: 1.2 },
        });
      });
    });
    return () => media.revert();
  }, { scope: rootRef });

  return (
    <section className="projects" id="projects" ref={rootRef} aria-labelledby="projects-title">
      <div className="projects-heading shell">
        <div><p className="section-kicker">Selected work</p><h2 id="projects-title">The detail is the difference.</h2></div>
        <p>From structure to final finish, every project is shaped by the same disciplined standard.</p>
      </div>
      <div className="project-grid shell">
        {projects.map((project) => (
          <article className={`project ${project.className}`} key={project.name}>
            <div className="project-image">
              <img src={project.image} alt={`${project.name} construction project`} width="1672" height="942" loading="lazy" />
            </div>
            <div className="project-caption">
              <div><h3>{project.name}</h3><p>{project.type}</p></div>
              <ArrowUpRight size={20} aria-hidden="true" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
