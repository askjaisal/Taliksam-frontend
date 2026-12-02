import Sidebar from './Sidebar'

const pageTitles = {
  dashboard: 'Dashboard',
  'create-admin': 'Create admin',
  admins: 'Admin list',
}

function DashboardLayout({
  admin,
  activePage,
  canManageAdmins,
  error,
  isSigningOut,
  onNavigate,
  onAdminList,
  onSignOut,
  children,
}) {
  const visiblePage = canManageAdmins ? activePage : 'dashboard'
  const pageTitle = pageTitles[visiblePage] || pageTitles.dashboard
  const initial = (admin.name || 'A').trim().charAt(0).toUpperCase()

  return (
    <div className="dashboard-shell">
      <Sidebar
        activePage={visiblePage}
        canManageAdmins={canManageAdmins}
        isSigningOut={isSigningOut}
        onNavigate={(page) => page === 'admins' ? onAdminList() : onNavigate(page)}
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
          {children}
        </section>
      </main>
    </div>
  )
}

export default DashboardLayout
