import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import PrecisionSection from "./components/PrecisionSection.jsx";
import CinematicJourney from "./components/CinematicJourney.jsx";
import ExpertiseSection from "./components/ExpertiseSection.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import FinalCTA from "./components/FinalCTA.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header />
      <main id="main">
        <Hero />
        <PrecisionSection />
        <CinematicJourney />
        <ExpertiseSection />
        <ProjectsSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
