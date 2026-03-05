import { motion } from 'framer-motion'
import { useLang } from '../context/LangContext'

const icons = ['◻', '⬡', '△', '◈', '◇']

export default function Servicios() {
  const { t } = useLang()

  return (
    <section id="servicios" style={{ padding: '120px 32px', backgroundColor: '#fafaf8' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '72px' }}
        >
          <span style={{
            display: 'block', color: '#9a9a9a',
            fontSize: '0.75rem', fontWeight: 500,
            letterSpacing: '0.14em', textTransform: 'uppercase',
            marginBottom: '16px',
          }}>
            {t.servicios.tag}
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: 300, letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}>
            {t.servicios.title}
          </h2>
        </motion.div>

        {/* Services list */}
        <div>
          {t.servicios.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '48px 1fr 2fr',
                gap: '32px',
                alignItems: 'start',
                padding: '36px 0',
                borderTop: '1px solid rgba(0,0,0,0.1)',
                cursor: 'default',
                transition: 'background 0.2s',
              }}
              className="service-row"
              whileHover={{ x: 4 }}
            >
              <span style={{ color: '#c0c0c0', fontSize: '1.1rem', paddingTop: '4px' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 style={{
                fontSize: '1.15rem', fontWeight: 400,
                letterSpacing: '-0.01em', lineHeight: 1.3,
              }}>
                {item.title}
              </h3>
              <p style={{
                color: '#6a6a6a', lineHeight: 1.7,
                fontSize: '0.95rem',
              }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
          <div style={{ borderTop: '1px solid rgba(0,0,0,0.1)' }} />
        </div>
      </div>
    </section>
  )
}
