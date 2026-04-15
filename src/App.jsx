import { useEffect, useState } from 'react'
import './App.css'
import Footer from './components/Footer'
import NavBar from './components/NavBar/NavBar'
import AboutOman from './pages/AboutOman'
import Brands from './pages/Brands'
import FAQ from './pages/FAQ'
import Hero from './pages/Hero'
import HowItWorks from './pages/HowItWorks'
import Services from './pages/Services'
import Vehicles from './pages/Vehicles'
import Contact from './pages/Contact'
import BeatLoader from "react-spinners/BeatLoader";


function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
    {loading ?
    <div className='loader'>
      <BeatLoader color="#f8be18" height={150} width={150} />
    </div>
    :
    <>
        <NavBar />
        <Hero />
        <Brands />
        <HowItWorks />
        <Vehicles />
        <Services />
        <AboutOman />
        <FAQ />
        <Contact />
        <Footer />
    </>
    }
    </>
  )
}

export default App;