import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Location } from '../data/locations'

function LocationDetailPage() {

  const { slug } = useParams()

  const [location, setLocation] = useState<Location | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)


useEffect(() => {
  let isMounted = true

  async function fetchLocation() {
    if (!slug) {
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)
    setLocation(null)

    const { data, error } = await supabase
      .from('locations')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()

    if (!isMounted) return

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    if (!data) {
      setLoading(false)
      return
    }

    const formattedLocation: Location = {
      slug: data.slug,
      name: data.name,
      county: data.county,
      province: data.province,
      category: data.category,
      description: data.description,
      history: data.history,
      image: data.image ?? '',
      imageAlt: data.image_alt ?? '',
      latitude: data.latitude,
      longitude: data.longitude
    }

    setLocation(formattedLocation)
    setLoading(false)
  }

  fetchLocation()

  return () => {
    isMounted = false
  }
}, [slug])



  if (loading) {
  return <p>Loading location...</p>
}

if (error) {
  return <p>Unable to load location: {error}</p>
}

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
