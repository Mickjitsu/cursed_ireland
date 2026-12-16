
export type Location = {
  slug: string
  name: string
  county: string
  province: string
  category: string
  description: string
  history: string
  image: string
  imageAlt: string
  latitude: number
  longitude: number
}

export const locations: Location[] = [
  {
    slug: 'leap-castle',
    name: 'Leap Castle',
    county: 'County Offaly',
    province: 'Leinster',
    category: 'Haunted History',
    description:
      'One of Ireland\'s most notorious castles, surrounded by centuries of dark history and supernatural folklore.',
    history:
      'Leap Castle has a long and violent history, including accounts of conflict within the O\'Carroll family. It is also associated with stories of a supernatural presence known as the Elemental.',
    image: '/images/leap.webp',
    imageAlt: 'Leap Castle in County Offaly',
    latitude: 53.028,
    longitude: -7.91
  },
  {
    slug: 'hellfire-club',
    name: 'The Hellfire Club',
    county: 'County Dublin',
    province: 'Leinster',
    category: 'Occult Folklore',
    description:
      'An atmospheric hilltop ruin associated with stories of strange gatherings and supernatural encounters.',
    history:
      'The building on Montpelier Hill was constructed in the eighteenth century. It later became associated with stories of occult gatherings and alleged supernatural activity.',
    image: '/images/hellfire-club.jpg',
    imageAlt: 'The Hellfire Club in County Dublin',
    latitude: 53.236,
    longitude: -6.293
  },
  {
    slug: 'dunluce-castle',
    name: 'Dunluce Castle',
    county: 'County Antrim',
    province: 'Ulster',
    category: 'Dark History',
    description:
      'A dramatic medieval castle perched above the Atlantic, with a history of conflict and tragedy.',
    history:
      'Dunluce Castle was an important stronghold on the north coast of Ireland. Its history includes the MacDonnell family and the eventual abandonment of the castle.',
    image: '/images/dunluce-castle.jpg',
    imageAlt: 'Dunluce Castle on the north coast of Ireland',
    latitude: 55.209,
    longitude: 6.579
  },

  {
    slug: 'loftus-hall',
    name: 'Loftus Hall',
    county: 'County Wexford',
    province: 'Leinster',
    category: 'Haunted History',
    description: 'A grand mansion on the Hook Peninsula, famous for one of Ireland’s most chilling supernatural legends.',
    history: 'The house has a long history associated with the Tottenham family. Its most famous legend tells of a mysterious visitor who arrived during a card game and was eventually revealed to be the Devil. This is folklore rather than an established historical event.',
    image: '/images/loftus-hall.jpg',
    imageAlt: 'Loftus Hall mansion on the Hook Peninsula',
    latitude: 52.1875,
    longitude: -6.8800
  },
  {
    slug: 'ballygally-castle',
    name: 'Ballygally Castle',
    county: 'County Antrim',
    province: 'Ulster',
    category: 'Haunted History',
    description: 'A historic coastal castle overlooking Ballygally Bay, associated with one of Northern Ireland’s best-known ghost stories.',
    history: 'Built in the seventeenth century, Ballygally Castle is associated with the legend of Lady Isabella Shaw, whose ghost is said to haunt the building. The story is part of the castle’s supernatural folklore.',
    image: '/images/ballygally-castle.jpg',
    imageAlt: 'Ballygally Castle overlooking the Antrim coast',
    latitude: 54.8970,
    longitude: -5.8580
  },
  {
    slug: 'crom-castle',
    name: 'Crom Castle',
    county: 'County Fermanagh',
    province: 'Ulster',
    category: 'Dark History',
    description: 'A secluded estate beside Upper Lough Erne, surrounded by ancient woodland, islands and atmospheric lakeside scenery.',
    history: 'The Crom estate has been associated with the Earls of Erne and the Crichton family for generations. Its history reflects the development of landed estates in Ireland, alongside the political and social changes that shaped the country.',
    image: '/images/crom-castle.jpg',
    imageAlt: 'Crom Castle beside Upper Lough Erne',
    latitude: 54.1690,
    longitude: -7.3750
  },
  {
    slug: 'carrowkeel',
    name: 'Carrowkeel Megalithic Cemetery',
    county: 'County Sligo',
    province: 'Connacht',
    category: 'Ancient Mysteries',
    description: 'A remote collection of prehistoric passage tombs overlooking the dramatic Bricklieve Mountains.',
    history: 'Carrowkeel is a Neolithic passage tomb complex dating back approximately five thousand years. Its burial chambers and monumental landscape offer a glimpse into the beliefs and burial practices of prehistoric communities.',
    image: '/images/carrowkeel.jpg',
    imageAlt: 'Ancient passage tombs in the Bricklieve Mountains',
    latitude: 54.0510,
    longitude: -8.3739
  },
  {
    slug: 'hill-of-tara',
    name: 'Hill of Tara',
    county: 'County Meath',
    province: 'Leinster',
    category: 'Mythology & Folklore',
    description: 'An ancient ceremonial landscape associated with Ireland’s legendary High Kings and the supernatural traditions of Irish mythology.',
    history: 'The Hill of Tara was an important prehistoric and early medieval ceremonial centre. Irish tradition connects it with the High Kings, the sovereignty goddess and legendary figures such as Cormac mac Airt. Its archaeological remains reflect a much older history than the surviving legends alone.',
    image: '/images/hill-of-tara.jpg',
    imageAlt: 'The ancient ceremonial landscape of the Hill of Tara',
    latitude: 53.5840,
    longitude: -6.6148
  },
  {
    slug: 'drombeg-stone-circle',
    name: 'Drombeg Stone Circle',
    county: 'County Cork',
    province: 'Munster',
    category: 'Ancient Mysteries',
    description: 'A prehistoric stone circle set within the atmospheric countryside of West Cork, associated with ancient ceremonial practices.',
    history: 'Drombeg is a recumbent stone circle dating to the Bronze Age. An archaeological complex nearby includes a fulacht fiadh, traditionally interpreted as a prehistoric cooking site. The precise purpose of the circle remains uncertain.',
    image: '/images/drombeg-stone-circle.jpg',
    imageAlt: 'Drombeg prehistoric stone circle in West Cork',
    latitude: 51.5646,
    longitude: -9.0870
  },
  {
    slug: 'glasnevin-cemetery',
    name: 'Glasnevin Cemetery',
    county: 'County Dublin',
    province: 'Leinster',
    category: 'Dark History',
    description: 'A vast Victorian cemetery containing the graves of some of Ireland’s most influential historical figures.',
    history: 'Established in 1832, Glasnevin Cemetery became an important burial ground for people of different religious backgrounds. It contains the graves of figures including Daniel O’Connell, Michael Collins and Éamon de Valera, reflecting Ireland’s complex political and social history.',
    image: '/images/glasnevin-cemetary.jpg',
    imageAlt: 'Historic gravestones and monuments at Glasnevin Cemetery',
    latitude: 53.3730,
    longitude: -6.2810
  },
  {
    slug: 'dunmore-cave',
    name: 'Dunmore Cave',
    county: 'County Kilkenny',
    province: 'Leinster',
    category: 'Dark History',
    description: 'A spectacular limestone cave system with a dark historical association dating back to the Viking period.',
    history: 'Dunmore Cave contains archaeological evidence of activity over many centuries. Medieval accounts, particularly the Annals of the Four Masters, associate the cave with a massacre during a Viking raid in 928 AD. The archaeological site and the written accounts provide a fascinating connection between natural history and Ireland’s violent past.',
    image: '/images/dunmore-cave.jpg',
    imageAlt: 'Limestone chambers and formations inside Dunmore Cave',
    latitude: 52.7440,
    longitude: -7.2460
  },
  {
    slug: 'aillwee-cave',
    name: 'Aillwee Cave',
    county: 'County Clare',
    province: 'Munster',
    category: 'Ancient Mysteries',
    description: 'An underground world beneath the Burren, containing dramatic limestone formations and evidence of ancient animal life.',
    history: 'Aillwee Cave is part of the remarkable karst landscape of the Burren. Its underground passages contain stalactites, stalagmites and the remains of prehistoric animals, including brown bears. The cave provides a glimpse into Ireland’s ancient natural environment.',
    image: '/images/aillwee-cave.jpg',
    imageAlt: 'Underground limestone formations inside Aillwee Cave',
    latitude: 53.1160,
    longitude: -9.1460
  },
  {
    slug: 'glendalough',
    name: 'Glendalough',
    county: 'County Wicklow',
    province: 'Leinster',
    category: 'Mythology & Folklore',
    description: 'An atmospheric glacial valley containing an ancient monastic settlement, surrounded by mountains, forests and dark lakes.',
    history: 'Glendalough was founded by St Kevin in the sixth century and developed into an important monastic centre. Its landscape contains churches, a famous round tower and ancient burial grounds. The valley is also associated with Irish religious traditions and stories of St Kevin.',
    image: '/images/glendalough.jpg',
    imageAlt: 'The ancient monastic settlement and round tower at Glendalough',
    latitude: 53.0103,
    longitude: -6.3275
  }
]
