import { useState } from 'react'
import '../App.css'
import Hero from '../components/Hero'
import LocationCard from '../components/LocationCard'


function HomePage() {

  const [search, setSearch] = useState('')

  const locations = [
    {
      name: 'Leap Castle',
      county: 'County Offaly',
      category: 'Haunted History',
      description: 'One of Ireland\'s most notorious castles, surrounded by centuries of dark history and supernatural folklore.'
    },
    {
      name: 'The Hellfire Club',
      county: 'County Dublin',
      category: 'Occult Folklore',
      description: 'An atmospheric hilltop ruin associated with stories of strange gatherings and supernatural encounters.'
    },
    {
      name: 'Dunluce Castle',
      county: 'County Antrim',
      category: 'Dark History',
      description: 'A dramatic medieval castle perched above the Atlantic, with a history of conflict and tragedy.'
    },
    {
      name: "Belfast Castle",
      county: "County Antrim",
      category: "Dark History",
      description: "A beautiful castle situated at the foot of the famous cave hill in Belfast."
    },
    {
      name: "The Rock of Cashel",
      county: "County Tipperary",
      category: "Dark History",
      description: "A historic site with a rich history, including tales of battles and legends." 
    }
  ]

  const filteredLocations = locations.filter((location) =>
    location.name.toLowerCase().includes(search.toLowerCase()) || location.county.toLowerCase().includes(search.toLowerCase())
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
              key={location.name}
              name={location.name}
              county={location.county}
              category={location.category}
              description={location.description}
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
