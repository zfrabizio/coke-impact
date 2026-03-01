import { useState } from 'react'

const styles = {
  container: { minHeight: '100vh', display: 'flex', flexDirection: 'column', maxWidth: 448, margin: '0 auto', background: '#fff' },
  inner: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '48px 24px' },
  title: { fontSize: 24, fontWeight: 700, marginBottom: 8 },
  logo: { width: 80, height: 80, background: '#F40009', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, color: '#fff', fontSize: 32, fontWeight: 900 },
  input: { width: '100%', padding: 14, borderRadius: 12, border: '1px solid #ddd', marginBottom: 16, fontSize: 16 },
  button: { width: '100%', padding: 16, background: '#F40009', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: 'pointer' },
  outlineBtn: { width: '100%', padding: 16, background: 'transparent', color: '#F40009', border: '2px solid #F40009', borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: 'pointer', marginTop: 24 },
}

function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { onLogin(); setLoading(false) }, 600)
  }

  const handleCocaColaId = () => {
    setLoading(true)
    setTimeout(() => { onLogin(); setLoading(false) }, 800)
  }

  return (
    <div style={styles.container}>
      <div style={styles.inner}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={styles.logo}>C</div>
          <h1 style={styles.title}>Welcome to Coca-Cola Impact</h1>
          <p style={{ color: '#666', fontSize: 14, margin: '0 auto', maxWidth: 280 }}>
            Verifiable social impact through the circular economy.
          </p>
        </div>
        <form onSubmit={handleSubmit} style={{ marginBottom: 24 }}>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required style={styles.input} />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={styles.input} />
          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <button type="button" onClick={handleCocaColaId} disabled={loading} style={styles.outlineBtn}>
          Login with Coca-Cola ID
        </button>
      </div>
      <p style={{ textAlign: 'center', fontSize: 12, color: '#666', paddingBottom: 32 }}>The Coca-Cola Company</p>
    </div>
  )
}

export default Login
