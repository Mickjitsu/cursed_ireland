import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'
import Hero from '../components/Hero'
import LocationCard from '../components/LocationCard'
import { useLocations } from '../hooks/useLocations'

function HomePage() {
  const { locations, loading, error } = useLocations()
  const [search, setSearch] = useState('')

  

const filteredLocations = locations.filter((location) =>
  `${location.name} ${location.county}`
    .toLowerCase()
    .includes(search.toLowerCase())
)
const visibleLocations = filteredLocations.slice(0, 6)

if (loading) {
  return <p>Loading locations...</p>
}

if (error) {
  return <p>Unable to load locations: {error}</p>
}
  return (
    <>
      <Hero />

      <section className="locations-section">

        <h2>Explore the darker side of Ireland</h2>

        <input
          type="text"
          placeholder="Search for a location..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <h3 className="home-featured-heading">Haunted locations</h3>

        <div
          className="locations-grid home-locations-grid"
          role="region"
          aria-label="Featured locations"
          tabIndex={0}
        >

          
            {visibleLocations.map((location) => (
                <LocationCard
                    key={location.slug}
                    slug={location.slug}
                    name={location.name}
                    county={location.county}
                    category={location.category}
                    description={location.description}
                    image={location.image}
                    imageAlt={location.imageAlt}
                />
            ))}     
        </div>

        {filteredLocations.length === 0 && (
          <p>No locations found. Try another search.</p>
        )}

        <Link to="/locations" className="view-all-locations">
          View all locations <span aria-hidden="true">→</span>
        </Link>

      </section>
    </>
  )
}


export default HomePage
