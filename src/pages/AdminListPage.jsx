function AdminListPage({
  admins,
  error,
  message,
  isLoading,
  onCreateAdmin,
}) {
  return (
    <div className="management-card admin-list-card">
      <div className="management-heading list-heading">
        <div>
          <h2>Administrators</h2>
          <p>Accounts that can sign in to the admin panel.</p>
        </div>
        <button className="management-submit compact-submit" onClick={onCreateAdmin} type="button">
          + Create admin
        </button>
      </div>
      {message && <p className="success-message" role="status">{message}</p>}
      {error && <p className="error-message" role="alert">{error}</p>}
      {isLoading ? (
        <div className="list-loading"><span className="spinner" /> Loading administrators...</div>
      ) : (
        <div className="table-scroll">
          <table className="admin-table">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th></tr>
            </thead>
            <tbody>
              {admins.map((admin) => (
                <tr key={admin.id}>
                  <td><strong>{admin.name}</strong></td>
                  <td>{admin.email}</td>
                  <td><span className={`table-role ${admin.role}`}>{admin.role.replace('_', ' ')}</span></td>
                  <td>
                    <span className={`account-status ${admin.isActive ? 'enabled' : 'disabled'}`}>
                      {admin.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                </tr>
              ))}
              {admins.length === 0 && (
                <tr><td className="empty-table" colSpan="4">No admin accounts found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AdminListPage
