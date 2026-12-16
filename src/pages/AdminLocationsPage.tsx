
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLocations } from '../hooks/useLocations'

function AdminLocationsPage() {
  const { locations, loading, error } = useLocations()

  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedProvince, setSelectedProvince] = useState('All')

  // Get unique categories and provinces from the database
  const categories = [...new Set(
    locations.map((location) => location.category)
  )]

  const provinces = [...new Set(
    locations.map((location) => location.province)
  )]

  // Filter locations based on search and selected filters
  const filteredLocations = locations.filter((location) => {
    const matchesSearch = `${location.name} ${location.county}`
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      selectedCategory === 'All' ||
      location.category === selectedCategory

    const matchesProvince =
      selectedProvince === 'All' ||
      location.province === selectedProvince

    return matchesSearch && matchesCategory && matchesProvince
  })

  if (loading) {
    return <p>Loading locations...</p>
  }

  if (error) {
    return <p>Unable to load locations: {error}</p>
  }

  return (
    <main className="admin-locations">

      <header className="admin-page-header">
        <div>
          <h1>Manage Locations</h1>
          <p>View and manage your Dark Ireland locations.</p>
          <Link
  to="/admin/locations/new"
  className="admin-add-button"
>
  + Add New Location
</Link>
        </div>

        <Link to="/admin" className="admin-back-link">
          Back to Dashboard
        </Link>
      </header>

      <section className="admin-location-controls">

        <input
          type="search"
          placeholder="Search by location or county..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
        >
          <option value="All">All Categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          value={selectedProvince}
          onChange={(event) => setSelectedProvince(event.target.value)}
        >
          <option value="All">All Provinces</option>

          {provinces.map((province) => (
            <option key={province} value={province}>
              {province}
            </option>
          ))}
        </select>

      </section>

      <section className="admin-location-results">

        <div className="admin-results-heading">
          <h2>Locations</h2>
          <p>
            Showing {filteredLocations.length} of {locations.length} locations
          </p>
        </div>

        {filteredLocations.length === 0 ? (
          <p>No locations found. Try adjusting your search or filters.</p>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-location-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>County</th>
                  <th>Province</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredLocations.map((location) => (
                  <tr key={location.slug}>
                    <td>{location.name}</td>
                    <td>{location.county}</td>
                    <td>{location.province}</td>
                    <td>{location.category}</td>
                    <td>
                      <Link to={`/locations/${location.slug}`}>
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </section>

    </main>
  )
}

export default AdminLocationsPage
