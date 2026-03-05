import { motion } from 'framer-motion'
import { useLang } from '../context/LangContext'

const projects = [
  {
    img: 'https://otamendi.eus/wp-content/uploads/2025/12/rehabilitacion_sate_donostia-1024x768.jpg',
    category: { es: 'Rehabilitación SATE', eu: 'SATE Errehabilitazioa' },
    title: { es: 'Rehabilitación de fachada en Donostia', eu: 'Fatxada errehabilitazioa Donostian' },
    year: '2024',
  },
  {
    img: 'https://otamendi.eus/wp-content/uploads/2025/12/fondo-servicios.jpg',
    category: { es: 'Proyecto de Arquitectura', eu: 'Arkitektura Proiektua' },
    title: { es: 'Proyecto de vivienda unifamiliar', eu: 'Etxebizitza unifamiliarreko proiektua' },
    year: '2024',
  },
  {
    img: 'https://otamendi.eus/wp-content/uploads/2025/12/fondo-proyectos-1024x533.jpg',
    category: { es: 'Reforma Integral', eu: 'Berrikuntza Integrala' },
    title: { es: 'Reforma integral de local comercial', eu: 'Merkataritza lokalaren berrikuntza integrala' },
    year: '2023',
  },
]

export default function Proyectos() {
  const { lang, t } = useLang()

  return (
    <section id="proyectos" style={{ padding: '120px 32px', backgroundColor: '#f2f2f0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'flex-end', marginBottom: '64px',
            flexWrap: 'wrap', gap: '16px',
          }}
        >
          <div>
            <span style={{
              display: 'block', color: '#9a9a9a',
              fontSize: '0.75rem', fontWeight: 500,
              letterSpacing: '0.14em', textTransform: 'uppercase',
              marginBottom: '16px',
            }}>
              {t.proyectos.tag}
            </span>
            <h2 style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: 300, letterSpacing: '-0.02em',
            }}>
              {t.proyectos.title}
            </h2>
          </div>
          <a href="https://otamendi.eus/proyectos/" target="_blank" rel="noopener noreferrer"
            style={{
              color: '#1a1a1a', textDecoration: 'none',
              fontSize: '0.85rem', fontWeight: 500,
              letterSpacing: '0.06em', textTransform: 'uppercase',
              borderBottom: '1px solid #1a1a1a', paddingBottom: '2px',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.5'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            {t.proyectos.vermas} →
          </a>
        </motion.div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
        }}>
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ cursor: 'pointer' }}
            >
              {/* Image */}
              <div style={{
                overflow: 'hidden', borderRadius: '4px',
                aspectRatio: i === 0 ? '4/3' : '4/3',
                marginBottom: '20px',
              }}>
                <motion.img
                  src={project.img}
                  alt={project.title[lang]}
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    width: '100%', height: '100%',
                    objectFit: 'cover', display: 'block',
                  }}
                />
              </div>

              {/* Info */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <span style={{
                    display: 'block', color: '#9a9a9a',
                    fontSize: '0.75rem', letterSpacing: '0.1em',
                    textTransform: 'uppercase', marginBottom: '6px',
                  }}>
                    {project.category[lang]}
                  </span>
                  <h3 style={{
                    fontSize: '1.05rem', fontWeight: 400,
                    lineHeight: 1.3, color: '#1a1a1a',
                  }}>
                    {project.title[lang]}
                  </h3>
                </div>
                <span style={{ color: '#c0c0c0', fontSize: '0.8rem', marginTop: '4px', flexShrink: 0 }}>
                  {project.year}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
