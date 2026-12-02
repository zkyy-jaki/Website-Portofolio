import { useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ServicesTools } from './components/ServicesTools';
import { LanguageProvider } from './context/LanguageContext';
import type { ProjectCategory } from './types/portfolio';

export function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-canvas text-primary selection:bg-accent selection:text-canvas">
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
    </LanguageProvider>
  );
}

export default App;
