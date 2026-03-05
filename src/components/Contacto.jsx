import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLang } from '../context/LangContext'
import { MapPin, Mail, Phone } from 'lucide-react'

const infoIcons = [MapPin, Mail, Phone]

export default function Contacto() {
  const { t } = useLang()
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => { e.preventDefault(); setSent(true) }

  const inputStyle = {
    width: '100%',
    backgroundColor: 'transparent',
    border: 'none',
    borderBottom: '1px solid rgba(0,0,0,0.2)',
    padding: '12px 0',
    fontSize: '1rem',
    color: '#1a1a1a',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'border-color 0.2s',
  }

  return (
    <section id="contacto" style={{ padding: '120px 32px', backgroundColor: '#1a1a1a' }}>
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
            display: 'block', color: 'rgba(255,255,255,0.4)',
            fontSize: '0.75rem', fontWeight: 500,
            letterSpacing: '0.14em', textTransform: 'uppercase',
            marginBottom: '16px',
          }}>
            {t.contacto.tag}
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: 300, letterSpacing: '-0.02em',
            color: '#ffffff', lineHeight: 1.1,
          }}>
            {t.contacto.title}
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '80px',
        }}>
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: '48px', fontSize: '1rem' }}>
              {t.contacto.subtitle}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              {t.contacto.info.map(({ label, value }, i) => {
                const Icon = infoIcons[i]
                return (
                  <div key={label} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <Icon size={16} color="rgba(255,255,255,0.3)" style={{ marginTop: '4px', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>{label}</div>
                      <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem' }}>{value}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {sent ? (
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', lineHeight: 1.7, paddingTop: '16px' }}>
                {t.contacto.enviado}
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                    {t.contacto.nombre}
                  </label>
                  <input
                    type="text" name="nombre"
                    placeholder={t.contacto.placeholder_nombre}
                    value={form.nombre} onChange={handleChange} required
                    style={{ ...inputStyle, borderBottomColor: 'rgba(255,255,255,0.15)', color: '#ffffff' }}
                    onFocus={e => e.target.style.borderBottomColor = 'rgba(255,255,255,0.6)'}
                    onBlur={e => e.target.style.borderBottomColor = 'rgba(255,255,255,0.15)'}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                    {t.contacto.email}
                  </label>
                  <input
                    type="email" name="email"
                    placeholder="email@ejemplo.com"
                    value={form.email} onChange={handleChange} required
                    style={{ ...inputStyle, borderBottomColor: 'rgba(255,255,255,0.15)', color: '#ffffff' }}
                    onFocus={e => e.target.style.borderBottomColor = 'rgba(255,255,255,0.6)'}
                    onBlur={e => e.target.style.borderBottomColor = 'rgba(255,255,255,0.15)'}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                    {t.contacto.mensaje}
                  </label>
                  <textarea
                    name="mensaje"
                    placeholder={t.contacto.placeholder_mensaje}
                    value={form.mensaje} onChange={handleChange} required
                    rows={4}
                    style={{ ...inputStyle, borderBottomColor: 'rgba(255,255,255,0.15)', color: '#ffffff', resize: 'none' }}
                    onFocus={e => e.target.style.borderBottomColor = 'rgba(255,255,255,0.6)'}
                    onBlur={e => e.target.style.borderBottomColor = 'rgba(255,255,255,0.15)'}
                  />
                </div>
                <button type="submit" style={{
                  alignSelf: 'flex-start',
                  backgroundColor: '#ffffff', color: '#1a1a1a',
                  padding: '14px 32px', border: 'none',
                  borderRadius: '4px', fontWeight: 500,
                  fontSize: '0.875rem', letterSpacing: '0.06em',
                  textTransform: 'uppercase', cursor: 'pointer',
                  fontFamily: 'inherit', transition: 'background 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#e8e8e6'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = '#ffffff'}
                >
                  {t.contacto.enviar}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
