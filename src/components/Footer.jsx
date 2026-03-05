import { useLang } from '../context/LangContext'

export default function Footer() {
  const { t } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer style={{
      backgroundColor: '#1a1a1a',
      borderTop: '1px solid rgba(255,255,255,0.08)',
      padding: '32px',
    }}>
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', flexWrap: 'wrap', gap: '16px',
      }}>
        <span style={{
          fontFamily: 'Cormorant Garamond, Georgia, serif',
          fontSize: '1.1rem', fontWeight: 400,
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.6)',
        }}>
          Otamendi
        </span>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>
          © {year} Otamendi Arkitektura. {t.footer.copy}
        </p>
      </div>
    </footer>
  )
}
