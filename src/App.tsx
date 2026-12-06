import { useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';
import InteractiveBackground from '@/components/effects/InteractiveBackground';
import ScrollProgress from '@/components/effects/ScrollProgress';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LanguageProvider } from '@/context/LanguageContext';
import { useLanguage } from '@/context/language';
import Navigation from '@/sections/Navigation';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Projects from '@/sections/Projects';
import Skills from '@/sections/Skills';
import Services from '@/sections/Services';
import Experience from '@/sections/Experience';
import Blog from '@/sections/Blog';
import Papers from '@/sections/Papers';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';
import './App.css';

// Language switch changes text lengths and layout heights, which invalidates
// ScrollTrigger start positions computed at mount; refresh recalculates them.
const ScrollTriggerRefresher = () => {
  const { language } = useLanguage();

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [language]);

  return null;
};

function App() {
  useEffect(() => {
    // Smooth scroll polyfill for Safari
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);

  return (
    <LanguageProvider>
      <ScrollTriggerRefresher />
      <InteractiveBackground />
      <ScrollProgress />
      <div className="relative min-h-screen bg-[#080d0b]/60 text-white overflow-x-hidden">
        <Navigation />

        {/* Main content */}
        <main className="relative z-10">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Services />
          <Experience />
          <Blog />
          <Papers />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        {/* Toast notifications */}
        <Toaster 
          position="top-center"
          toastOptions={{
            style: {
              background: '#0b1410',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#fff',
            },
          }}
        />
      </div>
    </LanguageProvider>
  );
}

export default App;
