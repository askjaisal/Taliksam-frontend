import { Link } from 'react-router-dom'

function DashboardPage({ admin, canManageAdmins, onNavigate, onAdminList }) {
  const initial = (admin.name || 'A').trim().charAt(0).toUpperCase()

  return (
    <>
      <div className="welcome-card">
        <p className="eyebrow">Talkisam control plane</p>
        <h2>Welcome back, {admin.name}</h2>
        <p>You are signed in to the administration dashboard.</p>
      </div>
      <div className="dashboard-info-card">
        <div className="dashboard-info-icon">{initial}</div>
        <div>
          <h3>Your account</h3>
          <p>{admin.email}</p>
          <span className="role-badge">{admin.role.replace('_', ' ')}</span>
        </div>
      </div>
      {canManageAdmins && (
        <div className="dashboard-shortcuts">
          <Link onClick={() => onNavigate('create-admin')} to="/admins/new">
            <span className="shortcut-icon">＋</span>
            <span><strong>Create an admin</strong><small>Add an administrator account</small></span>
            <span className="shortcut-arrow">→</span>
          </Link>
          <Link onClick={onAdminList} to="/admins">
            <span className="shortcut-icon">☷</span>
            <span><strong>View admins</strong><small>See administrator accounts</small></span>
            <span className="shortcut-arrow">→</span>
          </Link>
        </div>
      )}
    </>
  )
}

export default DashboardPage
