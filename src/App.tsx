import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsAndEducation from './components/SkillsAndEducation';
import ContactSection, { SiteFooter } from './components/ContactSection';
import { useTheme } from './lib/theme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main id="main">
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsAndEducation />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
