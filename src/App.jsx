import { useEffect, useState } from 'react'
import { api } from './lib/api'

function Brand() {
  return (
    <div className="mb-8 flex items-center justify-center gap-3">
      <div className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 to-blue-500 text-slate-950 shadow-lg shadow-blue-500/20">
        <svg aria-hidden="true" className="size-6" fill="none" viewBox="0 0 24 24">
          <path
            d="M5 7.5 12 4l7 3.5v5c0 4.1-2.8 7.2-7 8.5-4.2-1.3-7-4.4-7-8.5v-5Z"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
          <path
            d="m9 12 2 2 4-4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
        </svg>
      </div>
      <div className="text-left">
        <p className="text-lg font-semibold leading-5 tracking-tight text-white">Talkisam</p>
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
          Admin portal
        </p>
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
    <main className="relative isolate grid min-h-screen place-items-center overflow-hidden bg-[#07111f] px-4 py-10 text-slate-900 sm:px-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-48 size-[34rem] rounded-full bg-cyan-400/[0.09] blur-[120px]" />
        <div className="absolute -bottom-64 -right-36 size-[38rem] rounded-full bg-blue-600/[0.13] blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(30,64,100,0.28),transparent_58%)]" />
      </div>

      <div className="w-full max-w-[440px]">
        <Brand />

        <section className="rounded-[28px] border border-white/70 bg-white p-7 shadow-[0_32px_100px_-40px_rgba(0,0,0,0.7)] sm:p-10">
          {isCheckingSession ? (
            <div className="flex min-h-64 flex-col items-center justify-center text-center">
              <span className="size-8 animate-spin rounded-full border-[3px] border-slate-200 border-t-blue-600" />
              <p className="mt-5 text-sm font-medium text-slate-600">Checking your secure session...</p>
            </div>
          ) : admin ? (
            <div className="py-2">
              <div className="mb-8 grid size-14 place-items-center rounded-2xl bg-blue-50 text-lg font-bold text-blue-700">
                {(admin.name || 'A').trim().charAt(0).toUpperCase()}
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                Secure session active
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
                Welcome, {admin.name}
              </h1>
              <p className="mt-2 text-sm text-slate-500">{admin.email}</p>
              <div className="mt-6 inline-flex rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
                {admin.role.replace('_', ' ')}
              </div>
              <p className="mt-6 text-sm leading-6 text-slate-600">
                You are signed in to the Talkisam administration portal.
              </p>
              {error && (
                <p className="mt-5 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">
                  {error}
                </p>
              )}
              <button
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
                disabled={isSigningOut}
                onClick={handleSignOut}
                type="button"
              >
                {isSigningOut ? 'Signing out...' : 'Sign out'}
              </button>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-blue-50 text-blue-700">
                  <svg aria-hidden="true" className="size-6" fill="none" viewBox="0 0 24 24">
                    <path
                      d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10m-10.25 0h11.5c.69 0 1.25.56 1.25 1.25v7.5c0 .69-.56 1.25-1.25 1.25H6.75c-.69 0-1.25-.56-1.25-1.25v-7.5C5.5 10.56 6.06 10 6.75 10Z"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                    />
                    <path d="M12 14v2" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
                  </svg>
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                  Authorized access only
                </p>
                <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
                  Welcome back
                </h1>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Sign in to manage your Talkisam workspace.
                </p>
              </div>

              {error && (
                <div className="mb-5 flex gap-3 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">
                  <svg aria-hidden="true" className="mt-0.5 size-4 shrink-0" fill="none" viewBox="0 0 20 20">
                    <path d="M10 6v4m0 3h.01M8.27 3.5 1.9 14.5A1.73 1.73 0 0 0 3.4 17h13.2a1.73 1.73 0 0 0 1.5-2.5L11.73 3.5a2 2 0 0 0-3.46 0Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="email">
                    Email address
                  </label>
                  <div className="relative">
                    <svg aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24">
                      <path d="M4 6.5h16v11H4v-11Zm.5 1 7.5 5.75L19.5 7.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
                    </svg>
                    <input
                      autoComplete="username"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                      id="email"
                      name="email"
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="name@company.com"
                      required
                      type="email"
                      value={email}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="password">
                    Password
                  </label>
                  <div className="relative">
                    <svg aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24">
                      <path d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10m-10.25 0h11.5c.69 0 1.25.56 1.25 1.25v7.5c0 .69-.56 1.25-1.25 1.25H6.75c-.69 0-1.25-.56-1.25-1.25v-7.5C5.5 10.56 6.06 10 6.75 10Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
                    </svg>
                    <input
                      autoComplete="current-password"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-16 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                      id="password"
                      name="password"
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Enter your password"
                      required
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                    />
                    <button
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute inset-y-0 right-3 px-2 text-xs font-semibold text-slate-500 transition hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                      onClick={() => setShowPassword((visible) => !visible)}
                      type="button"
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>

                <button
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                  disabled={isSubmitting}
                  type="submit"
                >
                  {isSubmitting ? (
                    <>
                      <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign in
                      <svg aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 20 20">
                        <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
                      </svg>
                    </>
                  )}
                </button>
              </form>

              <div className="mt-7 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-xs text-slate-500">
                <svg aria-hidden="true" className="size-3.5 text-emerald-600" fill="none" viewBox="0 0 20 20">
                  <path d="m5 10 3.2 3.2L15.5 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
                Protected with a secure administrator session
              </div>
            </>
          )}
        </section>

        <p className="mt-6 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Talkisam. Authorized administrators only.
        </p>
      </div>
    </main>
  )
}

export default App
