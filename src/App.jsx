import Nav from './components/Nav'
import Hero from './components/Hero'
import ValuesStrip from './components/ValuesStrip'
import Story from './components/Story'
import Values from './components/Values'
import Brands from './components/Brands'
import Operate from './components/Operate'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

export default function App() {
  return (
    <div className="w-full overflow-x-hidden bg-sand">
      <Nav />
      <span id="top" className="block" />
      <main>
        <Hero />
        <ValuesStrip />
        <Story />
        <Values />
        <Brands />
        <Operate />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
