import { LangProvider } from './context/LangContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Servicios from './components/Servicios'
import Proyectos from './components/Proyectos'
import Nosotros from './components/Nosotros'
import Contacto from './components/Contacto'
import Footer from './components/Footer'

function App() {
  return (
    <LangProvider>
      <div style={{ backgroundColor: '#fafaf8', color: '#1a1a1a' }}>
        <Navbar />
        <main>
          <Hero />
          <Servicios />
          <Proyectos />
          <Nosotros />
          <Contacto />
        </main>
        <Footer />
      </div>
    </LangProvider>
  )
}

export default App
