import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Location } from '../data/locations'

export function useLocations() {
  const [locations, setLocations] = useState<Location[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    async function fetchLocations() {
      setLoading(true)
      setError(null)

      const { data, error } = await supabase
        .from('locations')
        .select('*')

      if (!isMounted) return

      if (error) {
        setError(error.message)
        setLoading(false)
        return
      }

      const formattedLocations: Location[] = data.map((row) => ({
        slug: row.slug,
        name: row.name,
        county: row.county,
        province: row.province,
        category: row.category,
        description: row.description,
        history: row.history,
        image: row.image ?? '',
        imageAlt: row.image_alt ?? '',
        latitude: row.latitude,
        longitude: row.longitude
      }))

      setLocations(formattedLocations)
      setLoading(false)
    }

    fetchLocations()

    return () => {
      isMounted = false
    }
  }, [])

  return { locations, loading, error }
}
