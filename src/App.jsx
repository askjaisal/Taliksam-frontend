import { useEffect, useState } from 'react'
import {
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import { api } from './lib/api'
import DashboardLayout from './components/dashboard/DashboardLayout'
import AdminListPage from './pages/AdminListPage'
import CreateAdminPage from './pages/CreateAdminPage'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'

const pagePaths = {
  dashboard: '/dashboard',
  'create-admin': '/admins/new',
  admins: '/admins',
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

function RequireAdmin({ admin }) {
  const location = useLocation()

  return admin
    ? <Outlet />
    : <Navigate to="/login" replace state={{ from: location }} />
}

function RequireSuperAdmin({ admin }) {
  return admin?.role === 'super_admin'
    ? <Outlet />
    : <Navigate to="/dashboard" replace />
}

function App() {
  const navigate = useNavigate()
  const location = useLocation()
  const [admin, setAdmin] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isCheckingSession, setIsCheckingSession] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [admins, setAdmins] = useState([])
  const [isLoadingAdmins, setIsLoadingAdmins] = useState(true)
  const [adminName, setAdminName] = useState('')
  const [newAdminEmail, setNewAdminEmail] = useState('')
  const [newAdminPassword, setNewAdminPassword] = useState('')
  const [isCreatingAdmin, setIsCreatingAdmin] = useState(false)
  const [adminMessage, setAdminMessage] = useState('')
  const [adminError, setAdminError] = useState('')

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

  useEffect(() => {
    if (admin?.role !== 'super_admin' || location.pathname !== '/admins') return undefined

    let active = true

    api.get('/admins')
      .then(({ data }) => {
        if (active) setAdmins(data.admins)
      })
      .catch((requestError) => {
        if (active) {
          setAdminError(
            requestError.response?.data?.error || 'Unable to load the admin list.',
          )
        }
      })
      .finally(() => {
        if (active) setIsLoadingAdmins(false)
      })

    return () => {
      active = false
    }
  }, [admin, location.pathname])

  async function handleLogin(event) {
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
      navigate('/dashboard', { replace: true })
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
      navigate('/login', { replace: true })
    } catch {
      setError('Could not end your session. Please try again.')
    } finally {
      setIsSigningOut(false)
    }
  }

  function prepareNavigation(page) {
    setAdminError('')
    setAdminMessage('')

    if (page === 'admins' && location.pathname !== pagePaths.admins) {
      setIsLoadingAdmins(true)
    }
  }

  function navigateTo(page) {
    prepareNavigation(page)
    navigate(pagePaths[page])
  }

  function openAdminList() {
    prepareNavigation('admins')
  }

  async function handleCreateAdmin(event) {
    event.preventDefault()
    setAdminError('')
    setAdminMessage('')
    setIsCreatingAdmin(true)

    try {
      await api.post('/admins', {
        name: adminName,
        email: newAdminEmail,
        password: newAdminPassword,
      })
      setAdminName('')
      setNewAdminEmail('')
      setNewAdminPassword('')
      setAdminMessage('Admin account created successfully.')
      setIsLoadingAdmins(true)
      navigate('/admins')
    } catch (requestError) {
      setAdminError(
        requestError.response?.data?.error || 'Unable to create the admin account.',
      )
    } finally {
      setIsCreatingAdmin(false)
    }
  }

  const canManageAdmins = admin?.role === 'super_admin'

  if (isCheckingSession) {
    return (
      <LoginPage
        email={email}
        error={error}
        isCheckingSession
        isSubmitting={false}
        onEmailChange={setEmail}
        onPasswordChange={setPassword}
        onPasswordVisibilityChange={() => setShowPassword((visible) => !visible)}
        onSubmit={handleLogin}
        password={password}
        showPassword={showPassword}
      />
    )
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={admin
          ? <Navigate to="/dashboard" replace />
          : (
            <LoginPage
              email={email}
              error={error}
              isCheckingSession={false}
              isSubmitting={isSubmitting}
              onEmailChange={setEmail}
              onPasswordChange={setPassword}
              onPasswordVisibilityChange={() => setShowPassword((visible) => !visible)}
              onSubmit={handleLogin}
              password={password}
              showPassword={showPassword}
            />
          )}
      />
      <Route element={<RequireAdmin admin={admin} />}>
        <Route
          element={(
            <DashboardLayout
              admin={admin}
              canManageAdmins={canManageAdmins}
              error={error}
              isSigningOut={isSigningOut}
              onNavigate={prepareNavigation}
              onSignOut={handleSignOut}
            />
          )}
        >
          <Route
            path="/dashboard"
            element={(
              <DashboardPage
                admin={admin}
                canManageAdmins={canManageAdmins}
                onAdminList={openAdminList}
                onNavigate={prepareNavigation}
              />
            )}
          />
          <Route element={<RequireSuperAdmin admin={admin} />}>
            <Route
              path="/admins/new"
              element={(
                <CreateAdminPage
                  email={newAdminEmail}
                  error={adminError}
                  isCreating={isCreatingAdmin}
                  message={adminMessage}
                  name={adminName}
                  onEmailChange={setNewAdminEmail}
                  onNameChange={setAdminName}
                  onPasswordChange={setNewAdminPassword}
                  onSubmit={handleCreateAdmin}
                  password={newAdminPassword}
                />
              )}
            />
            <Route
              path="/admins"
              element={(
                <AdminListPage
                  admins={admins}
                  error={adminError}
                  isLoading={isLoadingAdmins}
                  message={adminMessage}
                  onCreateAdmin={() => navigateTo('create-admin')}
                />
              )}
            />
          </Route>
        </Route>
      </Route>
      <Route path="/" element={<Navigate to={admin ? '/dashboard' : '/login'} replace />} />
      <Route path="*" element={<Navigate to={admin ? '/dashboard' : '/login'} replace />} />
    </Routes>
  )
}

export default App
