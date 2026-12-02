function LoginPage({
  email,
  password,
  error,
  isCheckingSession,
  isSubmitting,
  showPassword,
  onEmailChange,
  onPasswordChange,
  onPasswordVisibilityChange,
  onSubmit,
}) {
  return (
    <main className="login-shell">
      <section className="brand-panel">
        <div className="brand-panel-inner">
          <div className="brand-copy">
            <h2>One control plane.</h2>
            <h2 className="accent-copy">Every market.</h2>
          </div>
        </div>
      </section>

      <section className="form-panel">
        <div className="login-card">
          {isCheckingSession ? (
            <div className="checking-state">
              <span className="spinner" />
              <p>Checking your secure session...</p>
            </div>
          ) : (
            <>
              <div className="login-heading">
                <p className="eyebrow">Control plane</p>
                <h1>Welcome back</h1>
                <p>Sign in to the admin panel</p>
              </div>

              {error && <div className="error-message" role="alert">{error}</div>}

              <form className="login-form" onSubmit={onSubmit}>
                <div className="field-group">
                  <label htmlFor="email">Email address</label>
                  <div className="input-wrap">
                    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                      <path d="M3.5 6.5h17v11h-17v-11Zm.5 1.5 8 5.25L20 8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    </svg>
                    <input
                      autoComplete="username"
                      id="email"
                      name="email"
                      onChange={(event) => onEmailChange(event.target.value)}
                      placeholder="superadmin@gmail.com"
                      required
                      type="email"
                      value={email}
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="password">Password</label>
                  <div className="input-wrap">
                    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                      <path d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10M6 10h12v10H6V10Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      <path d="M12 14v2" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
                    </svg>
                    <input
                      autoComplete="current-password"
                      id="password"
                      name="password"
                      onChange={(event) => onPasswordChange(event.target.value)}
                      required
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                    />
                    <button
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="password-toggle"
                      onClick={onPasswordVisibilityChange}
                      type="button"
                    >
                      <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                        <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" />
                        <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </button>
                  </div>
                </div>

                <button className="submit-button" disabled={isSubmitting} type="submit">
                  {isSubmitting ? 'Signing in...' : 'Sign in'}
                  {!isSubmitting && (
                    <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
                      <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
                    </svg>
                  )}
                </button>
              </form>
              <p className="access-note">Access is restricted to authorized administrators.</p>
            </>
          )}
        </div>
      </section>
    </main>
  )
}

export default LoginPage
