import 'leaflet/dist/leaflet.css'
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup
} from 'react-leaflet'

import { Link } from 'react-router-dom'
import type { Location } from '../data/locations'

type LocationMapProps = {
  locations: Location[]
}

function LocationMap({ locations }: LocationMapProps) {

  return (
    <MapContainer
      center={[53.4, -7.8]}
      zoom={6}
      scrollWheelZoom={false}
      className="ireland-map"
    >

      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {locations.map((location) => (

        <CircleMarker
          key={location.slug}
          center={[location.latitude, location.longitude]}
          radius={9}
          pathOptions={{
            color: '#b59a66',
            fillColor: '#b59a66',
            fillOpacity: 0.9
          }}
        >

          <Popup>
            <strong>{location.name}</strong>

            <p>{location.county}</p>

            <Link to={`/locations/${location.slug}`}>
              Discover this location
            </Link>
          </Popup>

        </CircleMarker>

      ))}

    </MapContainer>
  )
}

export default LocationMap
