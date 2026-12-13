
import { useParams, Link } from 'react-router-dom'
import { locations } from '../data/locations'

function LocationDetailPage() {

  const { slug } = useParams()

  const location = locations.find(
    (item) => item.slug === slug
  )

  if (!location) {
    return (
      <main>
        <h1>Location not found</h1>
        <Link to="/locations">
          Return to locations
        </Link>
      </main>
    )
  }

  return (
    <main className="location-detail">

      <span>{location.category}</span>

      <h1>{location.name}</h1>

      <h2>{location.county}</h2>

      <p>{location.description}</p>

      <section>
        <h2>The History</h2>
        <p>{location.history}</p>
      </section>

      <Link to="/locations">
        ← Back to locations
      </Link>

    </main>
  )
}

export default LocationDetailPage
