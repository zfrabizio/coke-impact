import { useState } from 'react'

const REWARDS = [
  { id: 'hat', name: 'Coca-Cola Heritage Hat', image: 'https://www.coca-colastore.com/media/catalog/product/1/5/15082_1.jpg', cost: 500 },
  { id: 'shirt', name: 'Classic Coca-Cola T-Shirt', image: 'https://www.coca-colastore.com/media/catalog/product/1/4/14986_v1.jpg', cost: 1000 },
]

function Rewards({ userPoints, setUserPoints }) {
  const [message, setMessage] = useState(null)
  const [imgErrors, setImgErrors] = useState({})

  const handleRedeem = (reward) => {
    if (userPoints < reward.cost) {
      setMessage('Keep Scanning!')
      setTimeout(() => setMessage(null), 2500)
      return
    }
    setUserPoints((prev) => prev - reward.cost)
    setMessage(`Redeemed! ${reward.name}`)
    setTimeout(() => setMessage(null), 2500)
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Rewards</h1>
        <div style={styles.pointsBadge}>
          <span style={styles.pointsLabel}>Your Points</span>
          <span style={styles.pointsValue}>{userPoints}</span>
        </div>
      </header>

      {message && (
        <div style={styles.message}>
          {message}
        </div>
      )}

      <div style={styles.grid}>
        {REWARDS.map((reward) => (
          <div key={reward.id} style={styles.card}>
            <div style={styles.imageWrap}>
              {!imgErrors[reward.id] ? (
                <img src={reward.image} alt={reward.name} style={styles.image} onError={() => setImgErrors(p => ({...p, [reward.id]: true}))} />
              ) : (
                <div style={styles.imageFallback}>{reward.name}</div>
              )}
            </div>
            <div style={styles.cardBody}>
              <h3 style={styles.cardTitle}>{reward.name}</h3>
              <span style={styles.cost}>{reward.cost} Points</span>
              <button
                onClick={() => handleRedeem(reward)}
                style={{ ...styles.redeemBtn, ...(userPoints < reward.cost ? styles.redeemBtnDisabled : {}) }}
              >
                {userPoints < reward.cost ? 'Keep Scanning!' : 'Redeem'}
              </button>
            </div>
          </div>
        ))}
      </div>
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
  message: { background: '#f0fdf4', color: '#166534', padding: 12, borderRadius: 12, marginBottom: 16, textAlign: 'center', fontWeight: 500 },
  grid: { display: 'flex', flexDirection: 'column', gap: 20 },
  card: { border: '1px solid #e5e5e5', borderRadius: 16, overflow: 'hidden', background: '#fff' },
  imageWrap: { aspectRatio: '4/3', background: '#f5f5f5', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  image: { width: '100%', height: '100%', objectFit: 'cover' },
  imageFallback: { padding: 16, textAlign: 'center', fontSize: 14, color: '#4A4A4A' },
  cardBody: { padding: 16 },
  cardTitle: { fontSize: 16, fontWeight: 600, color: '#2D2D2D', margin: '0 0 8px' },
  cost: { display: 'block', fontSize: 14, color: '#F40009', fontWeight: 600, marginBottom: 12 },
  redeemBtn: { width: '100%', padding: 12, background: '#F40009', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: 'pointer' },
  redeemBtnDisabled: { background: '#ccc', cursor: 'not-allowed' },
}

export default Rewards
