import { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import SalesReportDashboard from './components/SalesReportDashboard';
import ReportBuilder from './components/ReportBuilder';
import PresentationTemplates from './components/PresentationTemplates';
import WeatherSection from './components/WeatherSection';
import GoogleTrendsSection from './components/GoogleTrendsSection';
import CompetitorsListSection from './components/CompetitorsListSection';
import MarketplaceCompetitorSection from './components/MarketplaceCompetitorSection';
import PowerBISection from './components/PowerBISection';
import { WeatherProvider } from './context/WeatherContext';
import ChatBot from './components/ChatBot';

function App() {
  const [activeSection, setActiveSection] = useState('reports');
  const reportsRef = useRef(null);
  const builderRef = useRef(null);
  const weatherRef = useRef(null);
  const trendsRef = useRef(null);
  const competitorsRef = useRef(null);
  const marketplaceRef = useRef(null);
  const biRef = useRef(null);
  
  const handleNavigation = (section) => {
    setActiveSection(section);
    
    // Scroll to the selected section with smooth animation
    const sectionRefs = {
      reports: reportsRef,
      builder: builderRef,
      weather: weatherRef,
      trends: trendsRef,
      competitors: competitorsRef,
      marketplace: marketplaceRef,
      bi: biRef,
    };
    
    if (sectionRefs[section]?.current) {
      sectionRefs[section].current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Handle scroll events to update active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100; // Offset for header
      
      const sections = [
        { id: 'reports', ref: reportsRef },
        { id: 'builder', ref: builderRef },
        { id: 'weather', ref: weatherRef },
        { id: 'trends', ref: trendsRef },
        { id: 'competitors', ref: competitorsRef },
        { id: 'marketplace', ref: marketplaceRef },
        { id: 'bi', ref: biRef },
      ];
      
      for (const section of sections) {
        if (section.ref.current) {
          const offsetTop = section.ref.current.offsetTop;
          const offsetHeight = section.ref.current.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#121212] min-h-screen text-white font-sans">
      <WeatherProvider>
        <Header activeSection={activeSection} onNavigate={handleNavigation} />
        <main className="container mx-auto px-4 py-8">
          <section ref={reportsRef} id="reports-section" className="mb-12 pt-6">
            <SalesReportDashboard />
          </section>
          <section ref={weatherRef} id="weather-section" className="mb-12 pt-6">
            <WeatherSection />
          </section>
          <section ref={trendsRef} id="trends-section" className="mb-12 pt-6">
            <GoogleTrendsSection />
          </section>
          <section ref={competitorsRef} id="competitors-section" className="mb-12 pt-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white">Competitors</h2>
              <p className="text-[#b3b3b3] text-sm">Auto-detected competitor list for your base brands.</p>
            </div>
            <CompetitorsListSection />
          </section>
          <section ref={marketplaceRef} id="marketplace-section" className="mb-12 pt-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white">Marketplace Competitors</h2>
              <p className="text-[#b3b3b3] text-sm">Competitor analysis across major marketplaces in Indonesia.</p>
            </div>
            <MarketplaceCompetitorSection />
          </section>
          <section ref={biRef} id="bi-section" className="mb-12 pt-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white">BI Explorer</h2>
              <p className="text-[#b3b3b3] text-sm">Power BI–style interactive dashboard with slicers and visuals.</p>
            </div>
            <PowerBISection />
          </section>
          <section ref={builderRef} id="builder-section" className="mb-12 pt-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white">Customize Report/Dashboard</h2>
              <p className="text-[#b3b3b3] text-sm">Drag and drop components to build a dummy layout.</p>
            </div>
            <ReportBuilder />
            <div className="mt-8">
              <PresentationTemplates />
            </div>
          </section>
        </main>
      </WeatherProvider>

      {/* ChatBot Component */}
      <ChatBot />

      <footer className="bg-[#181818] py-6 mt-12">
        <div className="container mx-auto px-4 text-[#b3b3b3] text-sm text-center">
          <p>Sales Reporting & Business Intelligence Cybermax</p>
          <p className="mt-2">© 2025 Report and Analytics - Comprehensive Sales Analysis with AI Assistant</p>
        </div>
      </footer>
    </div>
  );
}

export default App;