
import { useState } from 'react'
import 'leaflet/dist/leaflet.css'
import { locations } from '../data/locations'
import LocationMap from '../components/LocationMap'
import LocationCard from '../components/LocationCard'

function LocationsPage() {

  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = [
    'All',
    'Haunted History',
    'Occult Folklore',
    'Dark History',
    'Ancient Mysteries',
    'Mythology & Folklore'
  ]

  const filteredLocations = locations.filter((location) => {
    return (
      selectedCategory === 'All' ||
      location.category === selectedCategory
    )
  })

  return (
    <main className="explorer-page">

      <section className="explorer-heading">

        <span>EXPLORE THE UNKNOWN</span>
        <div className="location-header">
          <h1>The Dark Ireland Explorer</h1>
        </div>
        <p>
          Discover haunted locations, ancient legends
          and forgotten histories across Ireland.
        </p>

      </section>

      <section className="explorer-map-section">

        <div className="explorer-controls">

          <h2>Explore the map</h2>

          <select
            value={selectedCategory}
            onChange={(event) =>
              setSelectedCategory(event.target.value)
            }
          >

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}

          </select>

        </div>

        <LocationMap locations={filteredLocations} />

        <p className="map-count">
          Showing {filteredLocations.length} locations
        </p>

      </section>

      <section className="explorer-locations">

        <h2>Discover these locations</h2>

        <div className="locations-grid">

          {filteredLocations.map((location) => (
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
          <p>No locations found in this category.</p>
        )}

      </section>

    </main>
  )
}

export default LocationsPage

