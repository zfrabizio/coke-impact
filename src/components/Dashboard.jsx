function Dashboard({ totalCans, userPoints }) {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Coca-Cola Impact</h1>
        <div style={styles.pointsBadge}>
          <span style={styles.pointsLabel}>Points</span>
          <span style={styles.pointsValue}>{userPoints}</span>
        </div>
      </header>

      <div style={styles.circularEconomy}>
        <div style={styles.loopGraphic}>
          <span style={styles.loopStep}>Bottle</span>
          <span style={styles.loopArrow}>→</span>
          <span style={styles.loopStep}>Bin</span>
          <span style={styles.loopArrow}>→</span>
          <span style={styles.loopStep}>Recycle</span>
          <span style={styles.loopArrow}>→</span>
          <span style={styles.loopStep}>New Bottle</span>
        </div>
        <p style={styles.loopText}>Circular Economy: Closing the Loop</p>
      </div>

      <div style={styles.stats}>
        <div style={styles.statCard}>
          <span style={styles.statLabel}>Cans Verified</span>
          <span style={styles.statValue}>{totalCans}</span>
        </div>
        <div style={styles.statCard}>
          <span style={styles.statLabel}>Impact Points</span>
          <span style={styles.statValue}>{userPoints}</span>
        </div>
      </div>

      <p style={styles.cta}>Scan Coca-Cola products to earn points and close the loop.</p>
    </div>
  )
}

const styles = {
  container: { padding: '24px 16px 100px', maxWidth: 448, margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 18, fontWeight: 700, color: '#2D2D2D', margin: 0 },
  pointsBadge: { background: '#F40009', color: '#fff', padding: '8px 16px', borderRadius: 12, textAlign: 'center' },
  pointsLabel: { display: 'block', fontSize: 10, opacity: 0.9, textTransform: 'uppercase' },
  pointsValue: { fontSize: 20, fontWeight: 700 },
  circularEconomy: { background: '#f8f8f8', borderRadius: 16, padding: 24, marginBottom: 24, textAlign: 'center', border: '1px solid #eee' },
  loopGraphic: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 8, marginBottom: 12 },
  loopStep: { background: '#F40009', color: '#fff', padding: '8px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600 },
  loopArrow: { color: '#4A4A4A', fontSize: 16 },
  loopText: { fontSize: 14, fontWeight: 600, color: '#2D2D2D', margin: 0 },
  stats: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 },
  statCard: { background: '#fff', border: '1px solid #e5e5e5', borderRadius: 12, padding: 16, textAlign: 'center' },
  statLabel: { display: 'block', fontSize: 12, color: '#4A4A4A', marginBottom: 4 },
  statValue: { fontSize: 24, fontWeight: 700, color: '#2D2D2D' },
  cta: { fontSize: 14, color: '#4A4A4A', textAlign: 'center', margin: 0 },
}

export default Dashboard
