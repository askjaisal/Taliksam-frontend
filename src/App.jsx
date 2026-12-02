import { useEffect, useState } from 'react'
import { api } from './lib/api'

function Brand() {
  return (
    <div className="flex items-center gap-2 text-[#ed1717]">
      <svg aria-hidden="true" className="size-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M5 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6h-3v5H6V7h5V4H5Z" />
        <path d="M14 3v3h3.17l-6.1 6.1 2.12 2.12 6.1-6.1V11h3V3h-8.29Z" />
      </svg>
      <span className="text-xl font-extrabold tracking-tight">care mall</span>
    </div>
  )
}

function MarketGraphic() {
  return (
    <div className="market-graphic" aria-hidden="true">
      <div className="market-link market-link-one" />
      <div className="market-link market-link-two" />
      <div className="market-link market-link-three" />
      <div className="market-link market-link-four" />
      <div className="market-node market-node-a"><span /></div>
      <div className="market-node market-node-b"><span /></div>
      <div className="market-node market-node-c"><span /></div>
      <div className="market-node market-node-d"><span /></div>
      <div className="market-node market-node-center">
        <div className="market-grid">
          <span /><span /><span /><span />
        </div>
      </div>
    </div>
  )
}

function getErrorMessage(error) {
  if (error.response?.status === 401) {
    return 'That email and password combination was not recognized.'
  }

  if (error.response?.data?.error) {
    return error.response.data.error
  }

  return 'Could not connect to Talkisam. Check that the backend is running and try again.'
}

function App() {
  const [admin, setAdmin] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isCheckingSession, setIsCheckingSession] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  useEffect(() => {
    let active = true

    api.get('/auth/me')
      .then(({ data }) => {
        if (active) setAdmin(data.user)
      })
      .catch((requestError) => {
        if (active && requestError.response?.status !== 401) {
          setError('Unable to verify your session. Please check the backend connection.')
        }
      })
      .finally(() => {
        if (active) setIsCheckingSession(false)
      })

    return () => {
      active = false
    }
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const { data } = await api.post('/auth/login', { email, password })

      if (!data.user) {
        throw new Error('The login response did not contain an account.')
      }

      setAdmin(data.user)
      setPassword('')
    } catch (loginError) {
      setError(loginError.response ? getErrorMessage(loginError) : 'Unable to reach the login service.')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleSignOut() {
    setError('')
    setIsSigningOut(true)

    try {
      await api.post('/auth/logout')
      setAdmin(null)
      setPassword('')
    } catch {
      setError('Could not end your session. Please try again.')
    } finally {
      setIsSigningOut(false)
    }
  }

  return (
    <main className="login-shell">
      <section className="brand-panel">
        <div className="brand-panel-inner">
          <Brand />
          <div className="brand-copy">
            <h2>One control plane.</h2>
            <h2 className="accent-copy">Every market.</h2>
          </div>
          <MarketGraphic />
        </div>
      </section>

      <section className="form-panel">
        <div className="login-card">
          {isCheckingSession ? (
            <div className="checking-state">
              <span className="spinner" />
              <p>Checking your secure session...</p>
            </div>
          ) : admin ? (
            <div className="signed-in-state">
              <div className="avatar">
                {(admin.name || 'A').trim().charAt(0).toUpperCase()}
              </div>
              <p className="eyebrow">Secure session active</p>
              <h1>Welcome, {admin.name}</h1>
              <p className="session-email">{admin.email}</p>
              <div className="role-badge">
                {admin.role.replace('_', ' ')}
              </div>
              <p className="session-copy">
                You are signed in to the Talkisam administration portal.
              </p>
              {error && (
                <p className="error-message" role="alert">
                  {error}
                </p>
              )}
              <button
                className="sign-out-button"
                disabled={isSigningOut}
                onClick={handleSignOut}
                type="button"
              >
                {isSigningOut ? 'Signing out...' : 'Sign out'}
              </button>
            </div>
          ) : (
            <>
              <div className="login-heading">
                <p className="eyebrow">Control plane</p>
                <h1>Welcome back</h1>
                <p>Sign in to the admin panel</p>
              </div>

              {error && (
                <div className="error-message" role="alert">
                  {error}
                </div>
              )}

              <form className="login-form" onSubmit={handleSubmit}>
                <div className="field-group">
                  <label htmlFor="email">
                    Email address
                  </label>
                  <div className="input-wrap">
                    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                      <path d="M3.5 6.5h17v11h-17v-11Zm.5 1.5 8 5.25L20 8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    </svg>
                    <input
                      autoComplete="username"
                      id="email"
                      name="email"
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="superadmin@gmail.com"
                      required
                      type="email"
                      value={email}
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="password">
                    Password
                  </label>
                  <div className="input-wrap">
                    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                      <path d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10M6 10h12v10H6V10Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      <path d="M12 14v2" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
                    </svg>
                    <input
                      autoComplete="current-password"
                      id="password"
                      name="password"
                      onChange={(event) => setPassword(event.target.value)}
                      required
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                    />
                    <button
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="password-toggle"
                      onClick={() => setShowPassword((visible) => !visible)}
                      type="button"
                    >
                      <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                        <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" />
                        <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </button>
                  </div>
                </div>

                <button
                  className="submit-button"
                  disabled={isSubmitting}
                  type="submit"
                >
                  {isSubmitting ? 'Signing in...' : 'Sign in'}
                  {!isSubmitting && (
                    <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
                      <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
                    </svg>
                  )}
                </button>
              </form>
              <p className="access-note">Access is restricted to authorized CareMall administrators.</p>
            </>
          )}
        </div>
      </section>
    </main>
  )
}

export default App
