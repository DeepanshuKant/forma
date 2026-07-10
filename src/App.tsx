import { useSmoothScroll } from './hooks/useSmoothScroll'
import CustomCursor from './components/CustomCursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Stats from './components/Stats'
import Process from './components/Process'
import Edge from './components/Edge'
import Pricing from './components/Pricing'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  useSmoothScroll()

  return (
    <>
      <div className="grain" />
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Stats />
        <Process />
        <Edge />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  )
}

export default App
