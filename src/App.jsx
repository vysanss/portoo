import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import P2MWSection from './components/P2MWSection';
import SkillsSection from './components/SkillsSection';
import WebsitesSection from './components/WebsitesSection';
import ProjectsSection from './components/ProjectsSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300 overflow-x-hidden">
          <Navbar />
          <main className="overflow-x-hidden">
            <HeroSection />
            <AboutSection />
            <P2MWSection />
            <SkillsSection />
            <WebsitesSection />
            <ProjectsSection />
            <CertificationsSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
