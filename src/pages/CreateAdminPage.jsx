function CreateAdminPage({
  name,
  email,
  password,
  error,
  message,
  isCreating,
  onNameChange,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}) {
  return (
    <div className="management-card">
      <div className="management-heading">
        <h2>Create administrator</h2>
        <p>Create a standard admin account. It will not have access to admin management.</p>
      </div>
      {error && <p className="error-message" role="alert">{error}</p>}
      {message && <p className="success-message" role="status">{message}</p>}
      <form className="management-form" onSubmit={onSubmit}>
        <div className="field-group">
          <label htmlFor="admin-name">Full name</label>
          <input
            autoComplete="name"
            id="admin-name"
            onChange={(event) => onNameChange(event.target.value)}
            required
            value={name}
          />
        </div>
        <div className="field-group">
          <label htmlFor="admin-email">Email address</label>
          <input
            autoComplete="email"
            id="admin-email"
            onChange={(event) => onEmailChange(event.target.value)}
            required
            type="email"
            value={email}
          />
        </div>
        <div className="field-group">
          <label htmlFor="admin-password">Temporary password</label>
          <input
            autoComplete="new-password"
            id="admin-password"
            minLength={12}
            onChange={(event) => onPasswordChange(event.target.value)}
            required
            type="password"
            value={password}
          />
          <small className="field-hint">Use at least 12 characters.</small>
        </div>
        <button className="management-submit" disabled={isCreating} type="submit">
          {isCreating ? 'Creating account...' : 'Create admin'}
        </button>
      </form>
    </div>
  )
}

export default CreateAdminPage
