
type LocationCardProps = {
  name: string
  county: string
  category: string
  description: string
}

function LocationCard({
  name,
  county,
  category,
  description
}: LocationCardProps) {
  return (
    <article className="location-card">
      <span>{category}</span>

      <h3>{name}</h3>

      <p>{county}</p>

      <p>{description}</p>
    </article>
  )
}

export default LocationCard
