import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { useLang } from '../context/LangContext'

export default function Hero() {
  const { t } = useLang()

  return (
    <section style={{
      minHeight: '100vh', position: 'relative',
      display: 'flex', alignItems: 'flex-end',
      overflow: 'hidden',
    }}>
      {/* Background image */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(https://otamendi.eus/wp-content/uploads/2025/12/fondo-proyectos-1024x533.jpg)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        zIndex: 0,
      }} />

      {/* Overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0.15) 40%, rgba(10,10,10,0.75) 100%)',
        zIndex: 1,
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 2,
        maxWidth: '1200px', margin: '0 auto',
        padding: '0 32px 80px', width: '100%',
      }}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            display: 'inline-block',
            color: 'rgba(255,255,255,0.6)',
            fontSize: '0.8rem', fontWeight: 400,
            letterSpacing: '0.14em', textTransform: 'uppercase',
            marginBottom: '20px',
          }}
        >
          {t.hero.tag}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
            fontWeight: 300, lineHeight: 1.1,
            color: '#ffffff', letterSpacing: '-0.02em',
            marginBottom: '24px', maxWidth: '800px',
          }}
        >
          {t.hero.title}
          <br />
          <em style={{ fontStyle: 'italic', fontWeight: 400 }}>{t.hero.titleAccent}</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          style={{
            color: 'rgba(255,255,255,0.7)',
            fontSize: '1.05rem', lineHeight: 1.7,
            maxWidth: '520px', marginBottom: '40px',
          }}
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}
        >
          <a href="#proyectos" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            backgroundColor: '#ffffff', color: '#1a1a1a',
            padding: '14px 28px', borderRadius: '4px',
            textDecoration: 'none', fontWeight: 500,
            fontSize: '0.875rem', letterSpacing: '0.04em', textTransform: 'uppercase',
            transition: 'background 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f0f0ee'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#ffffff'}
          >
            {t.hero.cta1}
          </a>
          <a href="#contacto" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            backgroundColor: 'transparent', color: '#ffffff',
            padding: '14px 28px', borderRadius: '4px',
            textDecoration: 'none', fontWeight: 500,
            fontSize: '0.875rem', letterSpacing: '0.04em', textTransform: 'uppercase',
            border: '1px solid rgba(255,255,255,0.4)',
            transition: 'border-color 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.8)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'}
          >
            {t.hero.cta2}
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{
          position: 'absolute', bottom: '32px', right: '32px', zIndex: 2,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        }}
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ArrowDown size={18} color="rgba(255,255,255,0.5)" />
        </motion.div>
      </motion.div>
    </section>
  )
}
