import { motion } from 'framer-motion'
import { useLang } from '../context/LangContext'

export default function Nosotros() {
  const { t } = useLang()

  return (
    <section id="nosotros" style={{ padding: '120px 32px', backgroundColor: '#fafaf8' }}>
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '80px', alignItems: 'center',
      }}>

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span style={{
            display: 'block', color: '#9a9a9a',
            fontSize: '0.75rem', fontWeight: 500,
            letterSpacing: '0.14em', textTransform: 'uppercase',
            marginBottom: '20px',
          }}>
            {t.nosotros.tag}
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 3.5vw, 3rem)',
            fontWeight: 300, letterSpacing: '-0.02em',
            lineHeight: 1.15, marginBottom: '32px',
            whiteSpace: 'pre-line',
          }}>
            {t.nosotros.title}
          </h2>
          <p style={{ color: '#6a6a6a', lineHeight: 1.75, marginBottom: '16px', fontSize: '1rem' }}>
            {t.nosotros.p1}
          </p>
          <p style={{ color: '#6a6a6a', lineHeight: 1.75, fontSize: '1rem' }}>
            {t.nosotros.p2}
          </p>
        </motion.div>

        {/* Right: stats */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '0' }}
        >
          {t.nosotros.stats.map((stat, i) => (
            <div key={i} style={{
              padding: '36px 0',
              borderTop: i === 0 ? '1px solid rgba(0,0,0,0.1)' : '1px solid rgba(0,0,0,0.1)',
              borderBottom: i === t.nosotros.stats.length - 1 ? '1px solid rgba(0,0,0,0.1)' : 'none',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontFamily: 'Cormorant Garamond, Georgia, serif',
                fontWeight: 300, letterSpacing: '-0.02em',
                color: '#1a1a1a',
              }}>
                {stat.value}
              </span>
              <span style={{
                color: '#9a9a9a', fontSize: '0.85rem',
                fontWeight: 400, letterSpacing: '0.04em',
                textAlign: 'right', maxWidth: '160px',
              }}>
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
