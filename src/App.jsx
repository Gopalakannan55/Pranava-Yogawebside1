import Navbar from './components/Navbar'
import Hero from './components/Hero'
import YogaClassesSection from './components/YogaClassesSection'
import AboutSection from './components/AboutUs'
import ServicesSection from './components/ServicesSection'
import Programs from './components/Programs'
import YogaCards from './components/YogaCards'
import MeditationSection from './components/MeditationSection'
import OurFeatures from './components/OurFeatures'
import Reviews from './components/Reviews'
import ContactUs from './components/ContactUs'
import Footer from './components/Footer'

function App() {
  return (
    <div className="font-dm bg-white overflow-x-hidden">

      <Navbar />
      <Hero />
      <Programs />
      <AboutSection />
      <ServicesSection />
      <MeditationSection />
     <YogaClassesSection/>
      <YogaCards/>
      <OurFeatures />
      <Reviews />
      <ContactUs />
      <Footer /> 


    </div>
  )
}

export default App