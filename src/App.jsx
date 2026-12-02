import { useEffect, useState } from 'react'
import AdminListPage from './pages/AdminListPage'
import CreateAdminPage from './pages/CreateAdminPage'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'
import DashboardLayout from './components/dashboard/DashboardLayout'
import { api } from './lib/api'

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
  const [activePage, setActivePage] = useState('dashboard')
  const [admins, setAdmins] = useState([])
  const [isLoadingAdmins, setIsLoadingAdmins] = useState(false)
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
    if (admin?.role !== 'super_admin' || activePage !== 'admins') return undefined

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
  }, [admin, activePage])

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
      setActivePage('dashboard')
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
      setActivePage('dashboard')
      setPassword('')
    } catch {
      setError('Could not end your session. Please try again.')
    } finally {
      setIsSigningOut(false)
    }
  }

  function navigateTo(page) {
    setAdminError('')
    setAdminMessage('')
    setActivePage(page)
  }

  function openAdminList() {
    setAdminError('')
    setAdminMessage('')
    if (activePage !== 'admins') setIsLoadingAdmins(true)
    setActivePage('admins')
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
      setActivePage('admins')
    } catch (requestError) {
      setAdminError(
        requestError.response?.data?.error || 'Unable to create the admin account.',
      )
    } finally {
      setIsCreatingAdmin(false)
    }
  }

  if (!isCheckingSession && admin) {
    const canManageAdmins = admin.role === 'super_admin'
    const visiblePage = canManageAdmins ? activePage : 'dashboard'

    let pageContent

    if (visiblePage === 'create-admin' && canManageAdmins) {
      pageContent = (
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
      )
    } else if (visiblePage === 'admins' && canManageAdmins) {
      pageContent = (
        <AdminListPage
          admins={admins}
          error={adminError}
          isLoading={isLoadingAdmins}
          message={adminMessage}
          onCreateAdmin={() => navigateTo('create-admin')}
        />
      )
    } else {
      pageContent = (
        <DashboardPage
          admin={admin}
          canManageAdmins={canManageAdmins}
          onAdminList={openAdminList}
          onNavigate={navigateTo}
        />
      )
    }

    return (
      <DashboardLayout
        activePage={visiblePage}
        admin={admin}
        canManageAdmins={canManageAdmins}
        error={error}
        isSigningOut={isSigningOut}
        onAdminList={openAdminList}
        onNavigate={navigateTo}
        onSignOut={handleSignOut}
      >
        {pageContent}
      </DashboardLayout>
    )
  }

  return (
    <LoginPage
      email={email}
      error={error}
      isCheckingSession={isCheckingSession}
      isSubmitting={isSubmitting}
      onEmailChange={setEmail}
      onPasswordChange={setPassword}
      onPasswordVisibilityChange={() => setShowPassword((visible) => !visible)}
      onSubmit={handleLogin}
      password={password}
      showPassword={showPassword}
    />
  )
}

export default App
