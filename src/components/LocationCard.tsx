
import { Link } from 'react-router-dom'

type LocationCardProps = {
  slug: string
  name: string
  county: string
  category: string
  description: string
  image: string
  imageAlt: string
}

function LocationCard({
  slug,
  name,
  county,
  category,
  description,
  image,
  imageAlt
}: LocationCardProps) {

  return (
    <article className="location-card">

      <Link
        to={`/locations/${slug}`}
        className="location-image-link"
      >
        <img
          src={image}
          alt={imageAlt}
          className="location-image"
        />
      </Link>

      <div className="location-card-content">

        <span className="location-category">
          {category}
        </span>

        <h3>{name}</h3>

        <p className="location-county">
          {county}
        </p>

        <p>{description}</p>

        <Link
          to={`/locations/${slug}`}
          className="location-link"
        >
          Discover more →
        </Link>

      </div>

    </article>
  )
}

export default LocationCard
