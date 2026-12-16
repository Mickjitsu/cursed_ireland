import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function AdminLoginPage() {
  const { user, loading, isAdmin, adminLoading, login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Wait for authentication and admin checks
  if (loading || adminLoading) {
    return <p>Checking account...</p>
  }

  // Redirect existing administrators to the dashboard
  if (user && isAdmin) {
    return <Navigate to="/admin" replace />
  }

  // Signed-in users without admin permissions cannot use this page
  if (user && !isAdmin) {
    return <Navigate to="/" replace />
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setError('')
    setSubmitting(true)

    const result = await login(email, password)

    if (result.error) {
      setError(result.error)
      setSubmitting(false)
      return
    }

    // Authentication state will update through AuthContext
    navigate('/admin', { replace: true })
  }

  return (
    <main className="admin-login-page">
      <section className="admin-login-container">
        <h1>Dark Ireland</h1>
        <h2>Administrator Login</h2>

        <p>Sign in to access the administration dashboard.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="admin-email">Email address</label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" disabled={submitting}>
            {submitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default AdminLoginPage
