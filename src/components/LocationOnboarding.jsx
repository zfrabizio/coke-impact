function LocationOnboarding({ onGrant }) {
  return (
    <div style={styles.container}>
      <div style={styles.inner}>
        <div style={styles.iconWrap}>
          <svg width={40} height={40} viewBox="0 0 24 24" fill="#F40009">
            <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
          </svg>
        </div>
        <h2 style={styles.title}>Enable Location Services</h2>
        <p style={styles.subtitle}>Unlock local community events and recycling initiatives near you.</p>
        <div style={styles.card}>
          <p style={styles.cardTitle}>Allow Coca-Cola Impact to access your location?</p>
          <div style={styles.buttons}>
            <button onClick={() => onGrant(false)} style={styles.blockBtn}>Block</button>
            <button onClick={() => onGrant(true)} style={styles.allowBtn}>Allow</button>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: { minHeight: '100vh', display: 'flex', flexDirection: 'column', maxWidth: 448, margin: '0 auto', background: '#fff' },
  inner: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '48px 24px' },
  iconWrap: { width: 64, height: 64, borderRadius: '50%', background: 'rgba(244,0,9,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' },
  title: { fontSize: 20, fontWeight: 700, color: '#2D2D2D', textAlign: 'center', margin: '0 0 12px' },
  subtitle: { fontSize: 14, color: '#4A4A4A', textAlign: 'center', margin: '0 0 32px', lineHeight: 1.5 },
  card: { padding: 20, border: '2px solid #e5e5e5', borderRadius: 16, background: '#fafafa' },
  cardTitle: { fontSize: 14, fontWeight: 500, color: '#2D2D2D', margin: '0 0 16px' },
  buttons: { display: 'flex', gap: 12 },
  blockBtn: { flex: 1, padding: 12, border: '1px solid #ccc', background: '#fff', borderRadius: 12, cursor: 'pointer', fontSize: 16, fontWeight: 500 },
  allowBtn: { flex: 1, padding: 12, border: 'none', background: '#F40009', color: '#fff', borderRadius: 12, cursor: 'pointer', fontSize: 16, fontWeight: 600 },
}

export default LocationOnboarding
