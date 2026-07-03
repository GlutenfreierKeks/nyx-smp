import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Stats from '../components/Stats'
import Store from '../components/Store'
import Staff from '../components/Staff'
import Discord from '../components/Discord'
import FAQ from '../components/FAQ'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Stats />
      <Store />
      <Staff />
      <Discord />
      <FAQ />
      <Footer />
    </main>
  )
}