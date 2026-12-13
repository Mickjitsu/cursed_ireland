
import './App.css'
import Hero from './components/Hero'
import LocationCard from './components/LocationCard'


function App() {
  return (
    <>
      <Hero />

      <section className="locations-section">
        <h2>Explore the darker side of Ireland</h2>

        <div className="locations-grid">

          <LocationCard
            name="Leap Castle"
            county="County Offaly"
            category="Haunted History"
            description="One of Ireland's most notorious castles, surrounded by centuries of dark history and supernatural folklore."
          />

          <LocationCard
            name="The Hellfire Club"
            county="County Dublin"
            category="Occult Folklore"
            description="An atmospheric hilltop ruin associated with stories of strange gatherings and supernatural encounters."
          />

          <LocationCard
            name="Dunluce Castle"
            county="County Antrim"
            category="Dark History"
            description="A dramatic medieval castle perched above the Atlantic, with a history of conflict and tragedy."
          />

          <LocationCard
            name="Belfast Castle"
            county="County Antrim"
            category="Dark History"
            description="A beautiful castle situated at the foot of the famous cave hill in Belfast."
          />

        </div>
      </section>
    </>
  )
}

export default App
