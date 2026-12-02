function Sidebar({
  activePage,
  canManageAdmins,
  isSigningOut,
  onNavigate,
  onSignOut,
}) {
  return (
    <aside className="dashboard-sidebar">
      <div className="dashboard-brand">
        <span className="dashboard-brand-mark">T</span>
        <span>Talkisam <small>Admin</small></span>
      </div>
      <nav className="sidebar-nav" aria-label="Dashboard navigation">
        <button
          className={activePage === 'dashboard' ? 'active' : ''}
          onClick={() => onNavigate('dashboard')}
          type="button"
        >
          <span className="nav-icon">⌂</span> Dashboard
        </button>
        {canManageAdmins && (
          <>
            <p className="sidebar-label admin-nav-label">ADMINISTRATION</p>
            <button
              className={activePage === 'create-admin' ? 'active' : ''}
              onClick={() => onNavigate('create-admin')}
              type="button"
            >
              <span className="nav-icon">＋</span> Create admin
            </button>
            <button
              className={activePage === 'admins' ? 'active' : ''}
              onClick={() => onNavigate('admins')}
              type="button"
            >
              <span className="nav-icon">☷</span> Admin list
            </button>
          </>
        )}
      </nav>
      <button
        className="sidebar-signout"
        disabled={isSigningOut}
        onClick={onSignOut}
        type="button"
      >
        <span className="nav-icon">↪</span>
        {isSigningOut ? 'Signing out...' : 'Sign out'}
      </button>
    </aside>
  )
}

export default Sidebar
