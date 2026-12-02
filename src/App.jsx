import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar.jsx'
import Hero3D from './components/Hero3D.jsx'
import EventCustomizer from './components/EventCustomizer.jsx'
import SignatureProducts from './components/SignatureProducts.jsx'
import B2BSection from './components/B2BSection.jsx'
import Footer from './components/Footer.jsx'

gsap.registerPlugin(ScrollTrigger)
// Keep timeline progress tied to real time even if early frames are slow (shader compile)
gsap.ticker.lagSmoothing(0)

export default function App() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        })
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-obsidian">
      <Navbar />
      <main>
        <Hero3D />
        <EventCustomizer />
        <SignatureProducts />
        <B2BSection />
      </main>
      <Footer />
    </div>
  )
}
