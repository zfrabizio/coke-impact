function Mission() {
  const heroImageUrl = 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600'
  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <img src={heroImageUrl} alt="Recycling" style={styles.heroImage} onError={(e) => { e.target.style.display = 'none' }} />
        <div style={styles.heroOverlay}>
          <p style={styles.heroText}>Hands holding a Coca-Cola bottle with recycling symbol, clean sorting facility</p>
        </div>
      </div>

      <div style={styles.content}>
        <p style={styles.slogan}>Real Magic</p>
        <p style={styles.body}>
          Every scan you make closes the loop. The Coca-Cola Company: 75% collection efficiency by 2035.
        </p>
        <div style={styles.ctaBox}>
          <p style={styles.ctaText}>World Without Waste</p>
          <p style={styles.ctaSub}>The Coca-Cola Company initiative for a circular economy.</p>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: { paddingBottom: 100, maxWidth: 448, margin: '0 auto' },
  hero: { position: 'relative', height: 200, background: 'linear-gradient(135deg, #2D2D2D 0%, #4A4A4A 100%)', overflow: 'hidden' },
  heroImage: { width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 },
  heroOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.7))', padding: 16 },
  heroText: { margin: 0, color: '#fff', fontSize: 12, opacity: 0.9 },
  content: { padding: 24 },
  slogan: { fontSize: 28, fontWeight: 300, fontStyle: 'italic', color: '#2D2D2D', margin: '0 0 24px', textAlign: 'center' },
  body: { fontSize: 16, lineHeight: 1.6, color: '#2D2D2D', margin: '0 0 24px' },
  ctaBox: { background: 'rgba(244,0,9,0.08)', border: '1px solid rgba(244,0,9,0.2)', borderRadius: 16, padding: 20 },
  ctaText: { fontSize: 18, fontWeight: 600, color: '#F40009', margin: '0 0 8px' },
  ctaSub: { fontSize: 14, color: '#4A4A4A', margin: 0, lineHeight: 1.5 },
}

export default Mission
