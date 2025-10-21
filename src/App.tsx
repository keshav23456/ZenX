import './App.css'
import Footer from './components/Footer'
import Testimonials from './components/Testimonials'
import Features from './components/Features'
import {Hero}  from './components/Hero'
import {AboutUs} from './components/AboutUs'
import {Middle} from './components/Middle'
import { FloatingDock } from './components/ui/floating-dock'
import { useEffect } from 'react'

import { HomeIcon, User, Settings, Mail } from 'lucide-react'

function App() {
  useEffect(() => {
    // Add smooth scrolling behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Handle hash links on page load
    if (window.location.hash) {
      setTimeout(() => {
        const element = document.querySelector(window.location.hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }

    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    
    if (href === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.pushState(null, '', '/');
    } else {
      const element = document.querySelector(href);
      if (element) {
        const offset = 80; // Offset for floating dock
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
        window.history.pushState(null, '', href);
      }
    }
  };

  return (
      <div className="min-h-screen bg-gray-50 relative">
   
        <FloatingDock
          items={[
            {
              title: 'Home',
              icon: <HomeIcon className="w-5 h-5" />,
              href: '/',
              onClick: handleNavClick
            },
            {
              title: 'About',
              icon: <User className="w-5 h-5" />,
              href: '#about',
              onClick: handleNavClick
            },
            {
              title: 'Features',
              icon: <Settings className="w-5 h-5" />,
              href: '#features',
              onClick: handleNavClick
            },
            {
              title: 'Contact',
              icon: <Mail className="w-5 h-5" />,
              href: '#contact',
              onClick: handleNavClick
            }
          ]}
          desktopClassName="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50"
          mobileClassName="fixed bottom-6 right-6 z-50"/>

          <main className="relative">
            <section id="home">
              <Hero/>
            </section>
      
            <section id="about">
              <AboutUs/>
            </section>

            <section id="features">
              <Features/>
            </section>

            <Middle/>

            <Testimonials/>
          </main>

          <footer id="contact">
            <Footer />
          </footer>
      </div>
  )
}

export default App