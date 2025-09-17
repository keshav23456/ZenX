import './App.css'
import Footer from './components/Footer'
import Testimonials from './components/Testimonials'
import Features from './components/Features'
import {Hero}  from './components/Hero'
import {AboutUs} from './components/AboutUs'
import {Middle} from './components/Middle'
import { FloatingDock } from './components/ui/floating-dock'


import { HomeIcon, User, Settings, Mail, Phone } from 'lucide-react'
function App() {
  return (
      <div className="min-h-screen bg-gray-50 relative">
   
        <FloatingDock
          items={[
            {
              title: 'Home',
              icon: <HomeIcon className="w-5 h-5" />,
              href: '/'
            },
            {
              title: 'About',
              icon: <User className="w-5 h-5" />,
              href: '#about'
            },
            {
              title: 'Features',
              icon: <Settings className="w-5 h-5" />,
              href: '#features'
            },
            {
              title: 'Contact',
              icon: <Mail className="w-5 h-5" />,
              href: '#contact'
            }
          ]}
          desktopClassName="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50"
          mobileClassName="fixed bottom-6 right-6 z-50"/>

          <main className="relative">
            <Hero/>
      
              <AboutUs/>
              <Features/>
              <Middle/>
              <Testimonials/>
          </main>
          <Footer />
      </div>
  )
}

export default App