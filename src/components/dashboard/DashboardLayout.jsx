import Sidebar from './Sidebar'
import { Outlet, useLocation } from 'react-router-dom'

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/admins/new': 'Create admin',
  '/admins': 'Admin list',
}

function DashboardLayout({
  admin,
  canManageAdmins,
  error,
  isSigningOut,
  onNavigate,
  onSignOut,
}) {
  const { pathname } = useLocation()
  const pageTitle = pageTitles[pathname] || pageTitles['/dashboard']
  const initial = (admin.name || 'A').trim().charAt(0).toUpperCase()

  return (
    <div className="dashboard-shell">
      <Sidebar
        canManageAdmins={canManageAdmins}
        isSigningOut={isSigningOut}
        onNavigate={onNavigate}
        onSignOut={onSignOut}
      />
      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div>
            <p className="dashboard-breadcrumb">Workspace / {pageTitle}</p>
            <h1>{pageTitle}</h1>
          </div>
          <div className="topbar-user">
            <div className="topbar-avatar">{initial}</div>
            <div><strong>{admin.name}</strong><span>{admin.email}</span></div>
          </div>
        </header>
        <section className="dashboard-content">
          {error && <p className="error-message" role="alert">{error}</p>}
          <Outlet />
        </section>
      </main>
    </div>
  )
}

export default DashboardLayout
