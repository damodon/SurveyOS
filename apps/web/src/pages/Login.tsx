import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import styles from './Login.module.css'

type View = 'login' | 'register' | 'confirm'

export default function Login() {
  const { login, register, confirmCode, syncAfterSignIn, error } = useAuth()
  const navigate = useNavigate()
  const [view, setView] = useState<View>('login')
  const [loading, setLoading] = useState(false)
  const [pendingEmail, setPendingEmail] = useState('')
  const [form, setForm] = useState({ name: '', email: '', password: '', code: '' })

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login({ username: form.email, password: form.password })
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await register({
        username: form.email,
        password: form.password,
        options: { userAttributes: { email: form.email, name: form.name } },
      })
      setPendingEmail(form.email)
      setView('confirm')
    } finally {
      setLoading(false)
    }
  }

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await confirmCode(pendingEmail, form.code)
      await login({ username: pendingEmail, password: form.password })
      await syncAfterSignIn(form.name)
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logo}>
          <div className={styles.logoMark}>S</div>
          <span className={styles.logoText}>SurveyOS</span>
        </div>

        {view === 'login' && (
          <>
            <h1 className={styles.heading}>Welcome back</h1>
            <p className={styles.sub}>Sign in to your workspace</p>
            <form onSubmit={handleLogin} className={styles.form}>
              <div className={styles.field}>
                <label className={styles.label}>Email</label>
                <input className={styles.input} type="email" required value={form.email} onChange={set('email')} placeholder="you@company.com" />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Password</label>
                <input className={styles.input} type="password" required value={form.password} onChange={set('password')} placeholder="••••••••" />
              </div>
              {error && <p className={styles.error}>{error}</p>}
              <button className={styles.btn} type="submit" disabled={loading}>
                {loading ? 'Signing in…' : 'Sign in'}
              </button>
            </form>
            <p className={styles.switch}>
              No account? <button className={styles.link} onClick={() => setView('register')}>Create one</button>
            </p>
          </>
        )}

        {view === 'register' && (
          <>
            <h1 className={styles.heading}>Create your account</h1>
            <p className={styles.sub}>Get started free — no credit card required</p>
            <form onSubmit={handleRegister} className={styles.form}>
              <div className={styles.field}>
                <label className={styles.label}>Full name</label>
                <input className={styles.input} type="text" required value={form.name} onChange={set('name')} placeholder="Alex Carter" />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Work email</label>
                <input className={styles.input} type="email" required value={form.email} onChange={set('email')} placeholder="you@company.com" />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Password</label>
                <input className={styles.input} type="password" required minLength={8} value={form.password} onChange={set('password')} placeholder="Min. 8 characters" />
              </div>
              {error && <p className={styles.error}>{error}</p>}
              <button className={styles.btn} type="submit" disabled={loading}>
                {loading ? 'Creating account…' : 'Create account'}
              </button>
            </form>
            <p className={styles.switch}>
              Have an account? <button className={styles.link} onClick={() => setView('login')}>Sign in</button>
            </p>
          </>
        )}

        {view === 'confirm' && (
          <>
            <h1 className={styles.heading}>Check your email</h1>
            <p className={styles.sub}>We sent a verification code to <strong>{pendingEmail}</strong></p>
            <form onSubmit={handleConfirm} className={styles.form}>
              <div className={styles.field}>
                <label className={styles.label}>Verification code</label>
                <input className={styles.input} type="text" required value={form.code} onChange={set('code')} placeholder="123456" inputMode="numeric" autoComplete="one-time-code" />
              </div>
              {error && <p className={styles.error}>{error}</p>}
              <button className={styles.btn} type="submit" disabled={loading}>
                {loading ? 'Verifying…' : 'Verify & continue'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
