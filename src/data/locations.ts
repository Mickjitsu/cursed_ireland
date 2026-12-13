
export type Location = {
  slug: string
  name: string
  county: string
  category: string
  description: string
  history: string
  image: string
  imageAlt: string
}

export const locations: Location[] = [
  {
    slug: 'leap-castle',
    name: 'Leap Castle',
    county: 'County Offaly',
    category: 'Haunted History',
    description:
      'One of Ireland\'s most notorious castles, surrounded by centuries of dark history and supernatural folklore.',
    history:
      'Leap Castle has a long and violent history, including accounts of conflict within the O\'Carroll family. It is also associated with stories of a supernatural presence known as the Elemental.',
    image: '/images/leap.webp',
    imageAlt: 'Leap Castle in County Offaly'
  },
  {
    slug: 'hellfire-club',
    name: 'The Hellfire Club',
    county: 'County Dublin',
    category: 'Occult Folklore',
    description:
      'An atmospheric hilltop ruin associated with stories of strange gatherings and supernatural encounters.',
    history:
      'The building on Montpelier Hill was constructed in the eighteenth century. It later became associated with stories of occult gatherings and alleged supernatural activity.',
    image: '/images/leap.webp',
    imageAlt: 'Leap Castle in County Offaly'
  },
  {
    slug: 'dunluce-castle',
    name: 'Dunluce Castle',
    county: 'County Antrim',
    category: 'Dark History',
    description:
      'A dramatic medieval castle perched above the Atlantic, with a history of conflict and tragedy.',
    history:
      'Dunluce Castle was an important stronghold on the north coast of Ireland. Its history includes the MacDonnell family and the eventual abandonment of the castle.',
    image: '/images/leap.webp',
    imageAlt: 'Leap Castle in County Offaly'
  },
]
