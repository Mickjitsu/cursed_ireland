
import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import { Link } from 'react-router-dom'

function AdminDashboardPage() {
  const { user, logout } = useAuth()

  const [loggingOut, setLoggingOut] = useState(false)

  const [stats, setStats] = useState({
    locations: 0,
    counties: 0,
    categories: 0
  })

  const [statsLoading, setStatsLoading] = useState(true)
  const [statsError, setStatsError] = useState<string | null>(null)

  // Handle administrator logout
  async function handleLogout() {
    setLoggingOut(true)

    const { error } = await logout()

    if (error) {
      console.error('Sign out failed:', error)
      setLoggingOut(false)
    }
  }

  // Fetch dashboard statistics from Supabase
  useEffect(() => {
    let isMounted = true

    async function fetchDashboardStats() {
      setStatsLoading(true)
      setStatsError(null)

      // Get total number of locations
      const { count, error: countError } = await supabase
        .from('locations')
        .select('*', { count: 'exact', head: true })

      // Get county and category information
      const { data, error: dataError } = await supabase
        .from('locations')
        .select('county, category')

      if (!isMounted) return

      if (countError || dataError) {
        console.error('Dashboard statistics error:', countError || dataError)
        setStatsError('Unable to load dashboard statistics.')
        setStatsLoading(false)
        return
      }

      // Calculate unique counties and categories
      const uniqueCounties = new Set(
        data.map((location) => location.county)
      )

      const uniqueCategories = new Set(
        data.map((location) => location.category)
      )

      setStats({
        locations: count ?? 0,
        counties: uniqueCounties.size,
        categories: uniqueCategories.size
      })

      setStatsLoading(false)
    }

    fetchDashboardStats()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <main className="admin-dashboard">

      <header className="admin-header">
        <div>
          <h1>Dark Ireland</h1>
          <p>Administration Dashboard</p>
        </div>

        <button
          onClick={handleLogout}
          disabled={loggingOut}
        >
          {loggingOut ? 'Signing out...' : 'Sign out'}
        </button>
      </header>

      <section className="admin-welcome">
        <h2>Welcome back</h2>

        <p>
          Signed in as: {user?.email}
        </p>

        <p>
          Manage your locations, stories and content from here.
        </p>
      </section>

      <section className="admin-overview">
        <h2>Dashboard Overview</h2>

        <div className="admin-stat-grid">

          <div className="admin-stat-card">
            <h3>Locations</h3>
            <p>
              {statsLoading ? 'Loading...' : stats.locations}
            </p>
          </div>

          <div className="admin-stat-card">
            <h3>Categories</h3>
            <p>
              {statsLoading ? 'Loading...' : stats.categories}
            </p>
          </div>

          <div className="admin-stat-card">
            <h3>Counties</h3>
            <p>
              {statsLoading ? 'Loading...' : stats.counties}
            </p>
          </div>

        </div>

        {statsError && (
          <p className="login-error" role="alert">
            {statsError}
          </p>
        )}
      </section>

      <section className="admin-management">
        <h2>Content Management</h2>

        <div className="admin-management-grid">

          <Link
                to="/admin/locations"
                className="admin-management-card"
            >
                <h3>Manage Locations</h3>
             <p>
             View, add, edit and remove locations.
            </p>
        </Link>

          <div className="admin-management-card">
            <h3>Manage Images</h3>
            <p>
              Upload and organise location images.
            </p>
          </div>

          <div className="admin-management-card">
            <h3>Manage Stories</h3>
            <p>
              Manage historical accounts and folklore.
            </p>
          </div>

        </div>
      </section>

    </main>
  )
}

export default AdminDashboardPage
