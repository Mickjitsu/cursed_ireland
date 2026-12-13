import { useState } from 'react'
import '../App.css'
import Hero from '../components/Hero'
import LocationCard from '../components/LocationCard'
import { locations } from '../data/locations'


function HomePage() {

  const [search, setSearch] = useState('')

  

const filteredLocations = locations.filter((location) =>
  `${location.name} ${location.county}`
    .toLowerCase()
    .includes(search.toLowerCase())
)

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
          <p>No locations found. Try another search.</p>
        )}

      </section>
    </>
  )
}

export default HomePage
