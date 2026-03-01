import { useState } from 'react'

function Scan({ totalCans, setTotalCans, userPoints, setUserPoints }) {
  const [status, setStatus] = useState('idle') // idle | analyzing | success
  const [showModal, setShowModal] = useState(false)

  const handleStartScan = () => {
    setStatus('analyzing')
    setShowModal(true)
    setTimeout(() => {
      setTotalCans((prev) => prev + 1)
      setUserPoints((prev) => prev + 50)
      setStatus('success')
    }, 3000)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setStatus('idle')
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Scan Coca-Cola Products</h2>
      <p style={styles.subtitle}>Point at a can or bottle to verify</p>

      <div style={styles.cameraView}>
        <div style={styles.viewfinder}>
          <div style={{...styles.corner, top: 24, left: 24, borderTopWidth: 4, borderLeftWidth: 4}} />
          <div style={{...styles.corner, top: 24, right: 24, borderTopWidth: 4, borderRightWidth: 4}} />
          <div style={{...styles.corner, bottom: 24, left: 24, borderBottomWidth: 4, borderLeftWidth: 4}} />
          <div style={{...styles.corner, bottom: 24, right: 24, borderBottomWidth: 4, borderRightWidth: 4}} />
        </div>
        {status === 'idle' && (
          <div style={styles.placeholder}>
            <div style={styles.placeholderIcon}>📷</div>
            <p>Ready to scan</p>
          </div>
        )}
        {status === 'analyzing' && (
          <div style={styles.analyzing}>
            <div style={styles.spinner} />
            <p style={styles.analyzingText}>AI Analysis</p>
            <p style={styles.analyzingSub}>Verifying product...</p>
          </div>
        )}
      </div>

      {status === 'idle' && (
        <button onClick={handleStartScan} style={styles.scanBtn}>
          Start Scan
        </button>
      )}

      {showModal && (
        <div style={styles.modalOverlay} onClick={status === 'success' ? handleCloseModal : undefined}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            {status === 'analyzing' && (
              <>
                <div style={styles.spinner} />
                <p style={styles.modalTitle}>AI Analysis</p>
                <p style={styles.modalSub}>~3 seconds</p>
              </>
            )}
            {status === 'success' && (
              <>
                <div style={styles.successIcon}>✓</div>
                <p style={styles.modalTitle}>Verified!</p>
                <p style={styles.pointsEarned}>+50 Points</p>
                <p style={styles.modalSub}>The Coca-Cola Company Product Verified</p>
                <button onClick={handleCloseModal} style={styles.modalBtn}>Scan Again</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

const styles = {
  container: { padding: '24px 16px 100px', maxWidth: 448, margin: '0 auto' },
  title: { fontSize: 20, fontWeight: 700, color: '#2D2D2D', margin: '0 0 4px', textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#4A4A4A', margin: '0 0 24px', textAlign: 'center' },
  cameraView: { position: 'relative', aspectRatio: '4/5', background: '#2D2D2D', borderRadius: 16, overflow: 'hidden', marginBottom: 24 },
  viewfinder: { position: 'absolute', inset: 24, border: '2px solid rgba(244,0,9,0.5)', borderRadius: 12, pointerEvents: 'none' },
  corner: { position: 'absolute', width: 24, height: 24, borderColor: '#F40009', borderStyle: 'solid', borderWidth: 0 },
  placeholder: { position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', opacity: 0.8 },
  placeholderIcon: { fontSize: 48, marginBottom: 12 },
  analyzing: { position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(45,45,45,0.95)', color: '#fff' },
  spinner: { width: 48, height: 48, border: '4px solid rgba(244,0,9,0.3)', borderTopColor: '#F40009', borderRadius: '50%', animation: 'spin 1s linear infinite' },
  analyzingText: { marginTop: 16, fontWeight: 600 },
  analyzingSub: { marginTop: 4, fontSize: 14, opacity: 0.8 },
  scanBtn: { width: '100%', padding: 16, background: '#F40009', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: 'pointer' },
  modalOverlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: 24 },
  modal: { background: '#fff', borderRadius: 16, padding: 32, maxWidth: 320, width: '100%', textAlign: 'center' },
  modalTitle: { fontSize: 20, fontWeight: 700, color: '#2D2D2D', margin: '0 0 8px' },
  modalSub: { fontSize: 14, color: '#4A4A4A', margin: 0 },
  successIcon: { width: 64, height: 64, borderRadius: '50%', background: 'rgba(34,197,94,0.2)', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 32, fontWeight: 700 },
  pointsEarned: { fontSize: 24, fontWeight: 700, color: '#F40009', margin: '0 0 8px' },
  modalBtn: { marginTop: 24, padding: '12px 32px', background: '#F40009', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: 'pointer' },
}

export default Scan
