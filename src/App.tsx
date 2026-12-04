import { useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ServicesTools } from './components/ServicesTools';
import { TopographicWaveBackground } from './components/TopographicWaveBackground';
import { LanguageProvider } from './context/LanguageContext';
import type { ProjectCategory } from './types/portfolio';

export function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  return (
    <LanguageProvider>
      <div className="relative min-h-screen text-primary selection:bg-accent selection:text-canvas">
        <TopographicWaveBackground />
        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <About />
            <ServicesTools onSelectCategory={setActiveCategory} />
            <Projects
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </LanguageProvider>
  );
}

export default App;
