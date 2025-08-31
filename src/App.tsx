import './App.css'
import Footer from './components/Footer'
import Testimonials from './components/Testimonials'
import Features from './components/Features'
import {Hero}  from './components/Hero'
import {AboutUs} from './components/AboutUs'
import {Middle} from './components/Middle'
function App() {
  return (
      <div className="min-h-screen bg-gray-50 relative">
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