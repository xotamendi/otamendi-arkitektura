import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useLang } from '../context/LangContext'

export default function Navbar() {
  const { lang, toggle, t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: t.nav.servicios, href: '#servicios' },
    { label: t.nav.proyectos, href: '#proyectos' },
    { label: t.nav.nosotros, href: '#nosotros' },
    { label: t.nav.contacto, href: '#contacto' },
  ]

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      transition: 'all 0.4s ease',
      backgroundColor: scrolled ? 'rgba(250,250,248,0.96)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(0,0,0,0.08)' : 'none',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>

          {/* Logo */}
          <a href="#" style={{ textDecoration: 'none' }}>
            <span style={{
              fontFamily: 'Cormorant Garamond, Georgia, serif',
              fontSize: '1.4rem', fontWeight: 400,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: scrolled ? '#1a1a1a' : '#ffffff',
              transition: 'color 0.4s',
            }}>
              Otamendi
            </span>
          </a>

          {/* Desktop nav */}
          <nav style={{ display: 'flex', gap: '36px', alignItems: 'center' }} className="desk-nav">
            {links.map((link) => (
              <a key={link.label} href={link.href} style={{
                color: scrolled ? '#4a4a4a' : 'rgba(255,255,255,0.8)',
                textDecoration: 'none',
                fontSize: '0.875rem', fontWeight: 500,
                letterSpacing: '0.04em', textTransform: 'uppercase',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.target.style.color = scrolled ? '#1a1a1a' : '#ffffff'}
                onMouseLeave={e => e.target.style.color = scrolled ? '#4a4a4a' : 'rgba(255,255,255,0.8)'}
              >
                {link.label}
              </a>
            ))}

            {/* Lang toggle */}
            <button onClick={toggle} style={{
              background: 'none',
              border: scrolled ? '1px solid rgba(0,0,0,0.2)' : '1px solid rgba(255,255,255,0.4)',
              borderRadius: '4px', padding: '5px 12px',
              fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer',
              color: scrolled ? '#1a1a1a' : '#ffffff', letterSpacing: '0.06em',
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = scrolled ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              {lang === 'es' ? 'EU' : 'ES'}
            </button>

            <a href="#contacto" style={{
              backgroundColor: scrolled ? '#1a1a1a' : 'rgba(255,255,255,0.15)',
              color: '#ffffff',
              padding: '10px 22px', borderRadius: '4px',
              textDecoration: 'none', fontWeight: 500,
              fontSize: '0.85rem', letterSpacing: '0.04em',
              textTransform: 'uppercase', transition: 'all 0.3s',
              border: scrolled ? 'none' : '1px solid rgba(255,255,255,0.3)',
            }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = scrolled ? '#333' : 'rgba(255,255,255,0.25)'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = scrolled ? '#1a1a1a' : 'rgba(255,255,255,0.15)'}
            >
              {t.nav.cta}
            </a>
          </nav>

          {/* Mobile */}
          <div style={{ display: 'none', alignItems: 'center', gap: '12px' }} className="mob-nav">
            <button onClick={toggle} style={{
              background: 'none', border: '1px solid rgba(0,0,0,0.2)',
              borderRadius: '4px', padding: '4px 10px',
              fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', color: '#1a1a1a',
            }}>
              {lang === 'es' ? 'EU' : 'ES'}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} style={{
              background: 'none', border: 'none', cursor: 'pointer', color: '#1a1a1a',
            }}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            style={{ backgroundColor: '#fafaf8', borderTop: '1px solid rgba(0,0,0,0.08)', padding: '16px 32px 24px' }}>
            {links.map(link => (
              <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)} style={{
                display: 'block', padding: '13px 0',
                color: '#4a4a4a', textDecoration: 'none',
                fontSize: '0.9rem', fontWeight: 500,
                letterSpacing: '0.04em', textTransform: 'uppercase',
                borderBottom: '1px solid rgba(0,0,0,0.06)',
              }}>{link.label}</a>
            ))}
            <a href="#contacto" onClick={() => setMenuOpen(false)} style={{
              display: 'block', marginTop: '16px',
              backgroundColor: '#1a1a1a', color: '#fafaf8',
              padding: '13px', borderRadius: '4px',
              textDecoration: 'none', fontWeight: 500,
              textAlign: 'center', letterSpacing: '0.04em', textTransform: 'uppercase',
            }}>{t.nav.cta}</a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desk-nav { display: none !important; }
          .mob-nav { display: flex !important; }
        }
      `}</style>
    </header>
  )
}
