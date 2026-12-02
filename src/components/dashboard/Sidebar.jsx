import { NavLink } from 'react-router-dom'

function Sidebar({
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
        <NavLink
          className={({ isActive }) => isActive ? 'active' : ''}
          onClick={() => onNavigate('dashboard')}
          end
          to="/dashboard"
        >
          <span className="nav-icon">⌂</span> Dashboard
        </NavLink>
        {canManageAdmins && (
          <>
            <p className="sidebar-label admin-nav-label">ADMINISTRATION</p>
            <NavLink
              className={({ isActive }) => isActive ? 'active' : ''}
              onClick={() => onNavigate('create-admin')}
              end
              to="/admins/new"
            >
              <span className="nav-icon">＋</span> Create admin
            </NavLink>
            <NavLink
              className={({ isActive }) => isActive ? 'active' : ''}
              onClick={() => onNavigate('admins')}
              end
              to="/admins"
            >
              <span className="nav-icon">☷</span> Admin list
            </NavLink>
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
