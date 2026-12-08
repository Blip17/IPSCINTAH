export const MUSEUM_ASSETS = {
  malukuSpices: '/src/assets/images/spice_maluku_cloves_nutmeg_1796741697460.jpg',
  pepperArchipelago: '/src/assets/images/spice_pepper_archipelago_1796741698428.jpg',
  maritimeShip: '/src/assets/images/maritime_sriwijaya_ship_1796741698483.jpg',
  silkCaravan: '/src/assets/images/silk_road_caravan_1796741700238.jpg',
  industrialMill: '/src/assets/images/industrial_steam_factory_1796741699150.jpg',
  digitalNetwork: '/src/assets/images/digital_commerce_network_1796741699339.jpg',
} as const;

export interface SpiceRouteStop {
  id: string;
  order: number;
  name: string;
  region: string;
  coords: [number, number]; // [lat, lng]
  role: string;
  products: string[];
  geographicalImportance: string;
  relationship: string;
  shortExplanation: string;
  detailedNotes: string;
  category: 'production' | 'logistics' | 'gateway' | 'intermediary' | 'market';
  illustrationType: 'cloves' | 'port' | 'strait' | 'textiles' | 'gulf' | 'sea' | 'caravan' | 'europe';
}

export const SPICE_ROUTE_STOPS: SpiceRouteStop[] = [
  {
    id: 'maluku',
    order: 1,
    name: 'Maluku',
    region: 'Eastern Indonesian Archipelago',
    coords: [-1.5, 127.8],
    role: 'Origin of cloves and nutmeg. Main production region.',
    products: ['Cloves (Cengkeh)', 'Nutmeg (Pala)', 'Mace (Fuli)'],
    geographicalImportance:
      'Volcanic island soils, tropical rainfall, and sea breezes made Maluku the rare natural homeland of cloves and nutmeg.',
    relationship:
      'Supplied high-value aromatic spices shipped westward to collection ports along Java’s northern coast.',
    shortExplanation:
      'The eastern starting point of the maritime Spice Route, where rare spices entered inter-island networks.',
    detailedNotes:
      'Because cloves and nutmeg originally grew naturally only in specific islands of Maluku, global demand flowed across oceans toward this eastern archipelago.',
    category: 'production',
    illustrationType: 'cloves',
  },
  {
    id: 'java-north',
    order: 2,
    name: 'Java, Northern Coast',
    region: 'Javanese Sea Ports (Pasisir)',
    coords: [-6.8, 110.4],
    role: 'Collection ports and logistics centers. Ships collected spices and replenished rice and water.',
    products: ['Rice & Provisions', 'Fresh Water', 'Collected Spices'],
    geographicalImportance:
      'Sheltered northern harbors along the Java Sea offered calm anchorages and fertile agricultural hinterlands.',
    relationship:
      'Received spices from Maluku and prepared vessels with rice and supplies for the voyage toward the Strait of Malacca.',
    shortExplanation:
      'Vital maritime resupply hubs where long-distance spice vessels loaded food, water, and regional cargo.',
    detailedNotes:
      'Long ocean voyages depended on dependable logistics. Northern Javanese ports linked eastern spice producers with western sea lanes.',
    category: 'logistics',
    illustrationType: 'port',
  },
  {
    id: 'malacca',
    order: 3,
    name: 'Strait of Malacca',
    region: 'Southeast Asian Maritime Corridor',
    coords: [2.2, 102.2],
    role: 'Strategic maritime gateway connecting the Indian Ocean and South China Sea. Major meeting point for merchants from China, India, and Arabia.',
    products: ['Spices', 'Chinese Ceramics & Silk', 'Indian Textiles'],
    geographicalImportance:
      'A narrow, sheltered sea passage funneling ships between the Indian Ocean and East Asia according to seasonal monsoon winds.',
    relationship:
      'Connected Archipelago ports with Indian Ocean routes leading west toward Gujarat and Malabar.',
    shortExplanation:
      'The crossroads of Asian maritime trade where seasonal winds brought merchants from three major civilizations together.',
    detailedNotes:
      'Merchants waited in safe harbors along the strait for monsoon winds to reverse direction, turning ports into cosmopolitan exchange centers.',
    category: 'gateway',
    illustrationType: 'strait',
  },
  {
    id: 'india',
    order: 4,
    name: 'India (Malabar / Gujarat)',
    region: 'Western Indian Ocean Coast',
    coords: [15.5, 73.8],
    role: 'Indian Ocean trade intermediary. Merchants exchanged spices for textiles.',
    products: ['Cotton & Dyed Textiles', 'Black Pepper', 'Spices'],
    geographicalImportance:
      'Positioned centrally across the Arabian Sea, enabling seasonal crossings to both Southeast Asia and the Middle East.',
    relationship:
      'Acted as the crucial bridge between Southeast Asian spice merchants and vessels heading to the Persian Gulf and Red Sea.',
    shortExplanation:
      'Indian port cities transformed Southeast Asian spices into wider Indian Ocean exchanges, especially for woven cloth.',
    detailedNotes:
      'Textiles from Gujarat and Malabar were prized across Nusantara, creating a mutually reinforcing two-way exchange rather than a one-way shipment.',
    category: 'intermediary',
    illustrationType: 'textiles',
  },
  {
    id: 'persian-gulf',
    order: 5,
    name: 'Persian Gulf',
    region: 'Northern Arabian Sea Corridor',
    coords: [26.5, 55.2],
    role: 'Northern distribution route into the Middle East.',
    products: ['Spices', 'Pearls', 'Carpets & Silver'],
    geographicalImportance:
      'A sheltered maritime gulf extending deep inland toward Mesopotamia, Persia, and overland Middle Eastern cities.',
    relationship:
      'Carried cargo arriving from Indian ports northwards into West Asian commercial networks alongside the Red Sea branch.',
    shortExplanation:
      'One of two main West Asian sea corridors carrying Indian Ocean spice cargo toward Mediterranean markets.',
    detailedNotes:
      'Note: The route branched west of India—some vessels entered the Persian Gulf while others sailed into the Red Sea.',
    category: 'gateway',
    illustrationType: 'gulf',
  },
  {
    id: 'red-sea',
    order: 6,
    name: 'Red Sea',
    region: 'Arabian–African Sea Corridor',
    coords: [20.5, 38.8],
    role: 'Southern maritime route connecting the Indian Ocean to Egypt and surrounding regions.',
    products: ['Spices', 'Aromatic Resins', 'Gold & Ivory'],
    geographicalImportance:
      'A long sea channel bringing maritime cargo directly toward the Nile valley and northeastern Africa.',
    relationship:
      'Linked Indian Ocean trade routes directly to Egyptian river and land transport leading to Cairo and Alexandria.',
    shortExplanation:
      'The southern maritime corridor that carried spices close to the Mediterranean world via Egypt.',
    detailedNotes:
      'Navigating the Red Sea allowed cargo to stay aboard ships much farther west before short overland transfers to the Nile.',
    category: 'gateway',
    illustrationType: 'sea',
  },
  {
    id: 'egypt',
    order: 7,
    name: 'Egypt (Alexandria / Cairo)',
    region: 'Nile Delta & Eastern Mediterranean',
    coords: [30.8, 30.6],
    role: 'Major intermediary trading centers where spices were distributed toward European merchants.',
    products: ['Spices', 'Glassware', 'Mediterranean Wool & Silver'],
    geographicalImportance:
      'Positioned between the Red Sea and the Mediterranean Sea, connecting Indian Ocean trade with European maritime cities.',
    relationship:
      'Received spices via the Red Sea and transferred them at Alexandria to Venetian and other Mediterranean ships.',
    shortExplanation:
      'The vital transfer hub linking Asian and Middle Eastern sea networks with European Mediterranean merchants.',
    detailedNotes:
      'Because each intermediary added transport, tax, and handling costs, spices grew dramatically more valuable by the time they reached Alexandria.',
    category: 'intermediary',
    illustrationType: 'caravan',
  },
  {
    id: 'venice',
    order: 8,
    name: 'Southern Europe (Venice)',
    region: 'Northern Adriatic / Mediterranean',
    coords: [45.4, 12.3],
    role: 'Major final distribution market where spices reached European consumers.',
    products: ['Imported Spices', 'European Silver & Timber', 'Woolens'],
    geographicalImportance:
      'A maritime republic at the head of the Adriatic Sea with direct commercial links across Alpine passes into Central Europe.',
    relationship:
      'Purchased spices from Egyptian ports such as Alexandria and distributed them across European kingdoms.',
    shortExplanation:
      'The European gateway where Indonesian spices arrived at high prices for culinary, medicinal, and preservative uses.',
    detailedNotes:
      'High European demand and the desire to reach spice sources directly later motivated European oceanic expeditions.',
    category: 'market',
    illustrationType: 'europe',
  },
];

// Approximate maritime segment waypoints between stops for smooth coastal navigation visuals
export const SPICE_ROUTE_SEGMENTS: {
  from: string;
  to: string;
  waypoints: [number, number][];
}[] = [
  {
    from: 'maluku',
    to: 'java-north',
    waypoints: [
      [-1.5, 127.8],
      [-4.2, 122.5],
      [-5.6, 116.0],
      [-6.8, 110.4],
    ],
  },
  {
    from: 'java-north',
    to: 'malacca',
    waypoints: [
      [-6.8, 110.4],
      [-5.2, 106.5],
      [-1.5, 105.0],
      [2.2, 102.2],
    ],
  },
  {
    from: 'malacca',
    to: 'india',
    waypoints: [
      [2.2, 102.2],
      [5.8, 96.5],
      [6.2, 81.2],
      [9.5, 76.0],
      [15.5, 73.8],
    ],
  },
  {
    from: 'india',
    to: 'persian-gulf',
    waypoints: [
      [15.5, 73.8],
      [21.2, 66.5],
      [25.5, 58.2],
      [26.5, 55.2],
    ],
  },
  {
    from: 'india',
    to: 'red-sea',
    waypoints: [
      [15.5, 73.8],
      [13.0, 58.0],
      [12.6, 44.5],
      [20.5, 38.8],
    ],
  },
  {
    from: 'red-sea',
    to: 'egypt',
    waypoints: [
      [20.5, 38.8],
      [27.2, 34.0],
      [29.8, 32.5],
      [30.8, 30.6],
    ],
  },
  {
    from: 'persian-gulf',
    to: 'egypt',
    waypoints: [
      [26.5, 55.2],
      [30.2, 47.8],
      [33.0, 39.5],
      [30.8, 30.6],
    ],
  },
  {
    from: 'egypt',
    to: 'venice',
    waypoints: [
      [30.8, 30.6],
      [34.2, 24.5],
      [38.5, 18.8],
      [42.5, 15.0],
      [45.4, 12.3],
    ],
  },
];

export interface IndonesiaSpiceRegion {
  number: number;
  id: string;
  name: string;
  islandRegion: string;
  spice: string;
  coords: [number, number];
  locationSummary: string;
  historicalSignificance: string;
  whyProducer: string;
  climateSoil: string;
  tradeRole: string;
  image: string;
}

export const INDONESIA_SPICE_REGIONS: IndonesiaSpiceRegion[] = [
  {
    number: 1,
    id: 'lampung',
    name: 'Lampung',
    islandRegion: 'Southern Sumatra',
    spice: 'Black Pepper (Lada Hitam)',
    coords: [-5.4, 105.2],
    locationSummary: 'Southern tip of Sumatra bordering the Sunda Strait.',
    historicalSignificance:
      'Became one of the primary pepper-exporting regions linking Sumatra with Javanese and Sunda Strait shipping lanes.',
    whyProducer:
      'Humid tropical rainfall, fertile lowlands, and proximity to the Sunda Strait allowed farmers to grow climbing pepper vines and export harvests quickly.',
    climateSoil: 'Warm tropical monsoon climate with well-drained volcanic and alluvial soils.',
    tradeRole: 'Key source of black pepper traded across both Asian and European markets.',
    image: MUSEUM_ASSETS.pepperArchipelago,
  },
  {
    number: 2,
    id: 'bangka-belitung',
    name: 'Bangka Belitung',
    islandRegion: 'Off Eastern Coast of Sumatra',
    spice: 'White Pepper (Lada Putih)',
    coords: [-2.4, 106.5],
    locationSummary: 'Twin islands situated along the maritime corridor between Sumatra and Kalimantan.',
    historicalSignificance:
      'Renowned for high-grade white pepper processed by soaking ripe berries in clear flowing water.',
    whyProducer:
      'Clean freshwater streams for pepper processing, sandy-loam soils, and strategic proximity to the Strait of Malacca shipping routes.',
    climateSoil: 'Tropical maritime climate with abundant freshwater streams essential for white pepper preparation.',
    tradeRole: 'Supplied prized white pepper valued for milder heat and pale appearance.',
    image: MUSEUM_ASSETS.pepperArchipelago,
  },
  {
    number: 3,
    id: 'ternate-tidore',
    name: 'Ternate and Tidore',
    islandRegion: 'North Maluku',
    spice: 'Cloves (Cengkeh)',
    coords: [0.75, 127.38],
    locationSummary: 'Pair of volcanic cone islands off the western coast of Halmahera in North Maluku.',
    historicalSignificance:
      'Seat of powerful sultanates whose control over cloves drew merchants from Java, Arabia, China, and later Europe.',
    whyProducer:
      'Rich volcanic slopes combined with sea-moderated equatorial humidity created ideal conditions found naturally nowhere else.',
    climateSoil: 'Fertile volcanic ash slopes with steady equatorial warmth and sea mist.',
    tradeRole: 'Original global source of aromatic clove flower buds.',
    image: MUSEUM_ASSETS.malukuSpices,
  },
  {
    number: 4,
    id: 'banda-islands',
    name: 'Banda Islands',
    islandRegion: 'Central Maluku',
    spice: 'Nutmeg (Pala)',
    coords: [-4.52, 129.9],
    locationSummary: 'Small cluster of volcanic islands in the Banda Sea.',
    historicalSignificance:
      'The world’s original homeland of nutmeg and mace, making these tiny islands a focal point of intense international trade competition.',
    whyProducer:
      'Deep volcanic soils, shaded tropical canopies, and surrounding ocean winds sustained nutmeg trees uniquely well.',
    climateSoil: 'Volcanic island soils nourished by equatorial sea air.',
    tradeRole: 'Exclusive historical source of both nutmeg seeds and crimson mace.',
    image: MUSEUM_ASSETS.malukuSpices,
  },
];

export interface SilkRoadStop {
  number: number;
  id: string;
  name: string;
  region: string;
  type: 'land' | 'maritime';
  coords: [number, number];
  role: string;
  goods: string[];
  geographyNote: string;
}

export const SILK_ROAD_STOPS: SilkRoadStop[] = [
  // A. LAND SILK ROAD (1–8)
  {
    number: 1,
    id: 'changan',
    name: "Chang'an (Xi'an), China",
    region: 'Eastern Terminus',
    type: 'land',
    coords: [34.26, 108.94],
    role: 'Origin and production center for silk and ceramics.',
    goods: ['Woven Silk', 'Porcelain & Ceramics', 'Lacquerware'],
    geographyNote: 'Imperial capital situated in the fertile Wei River valley, anchoring the eastern start of overland caravans.',
  },
  {
    number: 2,
    id: 'dunhuang',
    name: 'Dunhuang, China',
    region: 'Hexi Corridor Gateway',
    type: 'land',
    coords: [40.14, 94.66],
    role: 'Oasis and branching point near the Taklamakan Desert.',
    goods: ['Silk', 'Jade', 'Manuscripts & Provisions'],
    geographyNote: 'Desert oasis where caravans prepared before splitting north or south around the harsh Taklamakan Desert.',
  },
  {
    number: 3,
    id: 'kashgar',
    name: 'Kashgar',
    region: 'Tarim Basin Edge',
    type: 'land',
    coords: [39.47, 75.99],
    role: 'Meeting point of northern and southern routes.',
    goods: ['Silk', 'Spices', 'Horses & Dried Fruit'],
    geographyNote: 'Oasis crossroads at the foot of the Pamir Mountains where northern and southern desert trails converged.',
  },
  {
    number: 4,
    id: 'samarkand',
    name: 'Samarkand, Central Asia',
    region: 'Transoxiana',
    type: 'land',
    coords: [39.65, 66.96],
    role: 'Major caravan trading city.',
    goods: ['Silk', 'Paper', 'Glassware & Silver'],
    geographyNote: 'Fertile river oasis connecting Chinese, Persian, Indian, and steppe caravan traders.',
  },
  {
    number: 5,
    id: 'persia',
    name: 'Persia',
    region: 'Iranian Plateau',
    type: 'land',
    coords: [32.65, 51.67],
    role: 'Important Middle Eastern connection.',
    goods: ['Carpets', 'Turquoise', 'Silk & Metalwork'],
    geographyNote: 'Elevated plateau linking Central Asian caravan roads directly toward Mesopotamia and the Mediterranean.',
  },
  {
    number: 6,
    id: 'antioch',
    name: 'Antioch, Syria',
    region: 'Eastern Mediterranean Coast',
    type: 'land',
    coords: [36.2, 36.16],
    role: 'Mediterranean coastal trading point.',
    goods: ['Eastern Silk', 'Olive Oil', 'Mediterranean Glass'],
    geographyNote: 'Port and river gateway where overland Asian goods reached Mediterranean shipping lanes.',
  },
  {
    number: 7,
    id: 'anatolia',
    name: 'Anatolia, Turkey',
    region: 'Asia Minor',
    type: 'land',
    coords: [38.9, 34.8],
    role: 'Land bridge between Asia and Europe.',
    goods: ['Textiles', 'Carpets', 'Metals & Grain'],
    geographyNote: 'Peninsular highland corridor carrying caravan networks west toward the Bosporus.',
  },
  {
    number: 8,
    id: 'constantinople',
    name: 'Constantinople (Istanbul)',
    region: 'Bosporus Strait',
    type: 'land',
    coords: [41.01, 28.98],
    role: 'Major gateway between Asia and Europe.',
    goods: ['Silk', 'Spices', 'Gold Coinage & Timber'],
    geographyNote: 'Straddles the strait linking the Black Sea and Mediterranean, bridging Asian land routes and European markets.',
  },
  // B. MARITIME SILK ROAD (9–14)
  {
    number: 9,
    id: 'guangzhou-quanzhou',
    name: 'Guangzhou / Quanzhou, China',
    region: 'South China Sea Coast',
    type: 'maritime',
    coords: [23.13, 113.26],
    role: 'Major Chinese departure ports.',
    goods: ['Porcelain', 'Silk', 'Tea'],
    geographyNote: 'Deep-water southern harbors launching ocean junks southward with winter monsoon winds.',
  },
  {
    number: 10,
    id: 'silk-malacca',
    name: 'Strait of Malacca',
    region: 'Southeast Asian Sea Passage',
    type: 'maritime',
    coords: [2.2, 102.2],
    role: 'Maritime gateway.',
    goods: ['Chinese Porcelain', 'Indonesian Spices', 'Forest Resins'],
    geographyNote: 'Essential sea bottleneck joining the South China Sea with the Indian Ocean.',
  },
  {
    number: 11,
    id: 'sri-lanka',
    name: 'Sri Lanka',
    region: 'Central Indian Ocean',
    type: 'maritime',
    coords: [6.93, 79.85],
    role: 'Transit and exchange island.',
    goods: ['Cinnamon', 'Gemstones', 'Ivory & Silk'],
    geographyNote: 'Mid-ocean stopover positioned where eastern and western Indian Ocean shipping fleets met.',
  },
  {
    number: 12,
    id: 'calicut',
    name: 'Calicut, India',
    region: 'Malabar Coast',
    type: 'maritime',
    coords: [11.25, 75.78],
    role: 'Important pepper and textile trading center.',
    goods: ['Black Pepper', 'Cotton Cloth', 'Timber'],
    geographyNote: 'Major Malabar port welcoming monsoon fleets from both Southeast Asia and Arabia.',
  },
  {
    number: 13,
    id: 'aden',
    name: 'Aden, Yemen',
    region: 'Mouth of the Red Sea',
    type: 'maritime',
    coords: [12.78, 45.03],
    role: 'Strategic port near the Red Sea entrance.',
    goods: ['Spices', 'Frankincense', 'Horses & Coffee'],
    geographyNote: 'Natural volcanic harbor guarding the narrow Bab-el-Mandeb strait into the Red Sea.',
  },
  {
    number: 14,
    id: 'jeddah',
    name: 'Jeddah / Red Sea',
    region: 'Red Sea Corridor',
    type: 'maritime',
    coords: [21.54, 39.17],
    role: 'Maritime route toward Egypt and the Mediterranean.',
    goods: ['Asian Spices', 'Textiles', 'Porcelain'],
    geographyNote: 'Mid-Red Sea anchorage funneling maritime cargo northward toward Egyptian markets and the Mediterranean.',
  },
];

export const SILK_LAND_PATH: [number, number][] = [
  [34.26, 108.94],
  [40.14, 94.66],
  [39.47, 75.99],
  [39.65, 66.96],
  [32.65, 51.67],
  [36.2, 36.16],
  [38.9, 34.8],
  [41.01, 28.98],
];

export const SILK_MARITIME_PATH: [number, number][] = [
  [23.13, 113.26],
  [14.5, 111.5],
  [2.2, 102.2],
  [5.8, 95.2],
  [6.93, 79.85],
  [11.25, 75.78],
  [12.78, 45.03],
  [21.54, 39.17],
  [29.8, 32.5],
];

export interface MaritimeFactor {
  id: string;
  title: string;
  summary: string;
  kingdomExample: string;
  causalEffect: string;
}

export const MARITIME_FACTORS: MaritimeFactor[] = [
  {
    id: 'crossroads',
    title: 'Strategic Oceanic Crossroads',
    summary: 'Indonesia lies directly between the Indian Ocean and the Pacific Ocean, linking Asia’s largest maritime markets.',
    kingdomExample: 'Both Sriwijaya and Majapahit stood at the center of east–west sea traffic.',
    causalEffect: 'Every long-distance ship sailing between China and India had to pass near Indonesian waters.',
  },
  {
    id: 'malacca-control',
    title: 'Control of the Strait of Malacca',
    summary: 'Commanding the Strait of Malacca meant regulating the main artery of Asian maritime commerce.',
    kingdomExample: 'Sriwijaya (7th–13th c.) built its prosperity by governing access through the strait.',
    causalEffect: 'Port taxes, anchorage fees, and transit duties generated massive royal revenue.',
  },
  {
    id: 'ports-lanes',
    title: 'Network of Ports & Shipping Lanes',
    summary: 'Connecting eastern spice islands with western entrepôt harbors created unified sea networks.',
    kingdomExample: 'Majapahit linked Javanese rice ports with Maluku spice producers and regional harbors.',
    causalEffect: 'Coordinated shipping schedules kept bulk provisions and high-value spices flowing smoothly.',
  },
  {
    id: 'naval-fleets',
    title: 'Strong Naval Fleets',
    summary: 'Well-armed fleets patrolled sea lanes, deterred piracy, and protected visiting merchant vessels.',
    kingdomExample: 'Sriwijaya and Majapahit deployed agile naval patrols across narrow straits and island seas.',
    causalEffect: 'When sea lanes were safe, international merchants chose these ports with confidence.',
  },
  {
    id: 'safe-logistics',
    title: 'Safe Ports & Supply Logistics',
    summary: 'Foreign ships needed fresh water, timber repairs, warehouses, and rice before continuing long voyages.',
    kingdomExample: 'Northern Javanese ports and Palembang provided reliable anchorage and supplies.',
    causalEffect: 'Dependable logistics kept merchants returning season after season.',
  },
  {
    id: 'monsoon-winds',
    title: 'Seasonal Monsoon Winds',
    summary: 'Reversing monsoon winds carried ships east during one half of the year and west during the other.',
    kingdomExample: 'Merchants waited in Archipelago ports during wind transitions, turning stopovers into bustling markets.',
    causalEffect: 'Extended layovers encouraged cultural exchange, diplomacy, and multi-ethnic port cities.',
  },
];

export interface TradePolicyDetail {
  id: string;
  name: string;
  shortDesc: string;
  mechanism: string;
  whoBenefits: string;
  whoPaysCost: string;
  visualFocus: string;
}

export const TRADE_POLICIES: TradePolicyDetail[] = [
  {
    id: 'tariff',
    name: 'Import Tariffs',
    shortDesc: 'A tax placed on foreign goods entering a country.',
    mechanism: 'Raises the retail price of imported goods so domestic producers can compete on price.',
    whoBenefits: 'Domestic producers gain price competitiveness; the government collects tariff revenue.',
    whoPaysCost: 'Domestic consumers pay higher prices and have fewer affordable import choices.',
    visualFocus: 'Price Ladder Simulation',
  },
  {
    id: 'quota',
    name: 'Import Quotas',
    shortDesc: 'A strict physical limit on how many units of a foreign good may enter the country.',
    mechanism: 'Caps import supply directly regardless of price, creating scarcity if domestic output cannot cover demand.',
    whoBenefits: 'Domestic producers face less foreign competition in the short run.',
    whoPaysCost: 'Consumers face higher prices and limited supply; domestic firms may feel less pressure to innovate.',
    visualFocus: 'Supply Cap Gate',
  },
  {
    id: 'subsidy',
    name: 'Subsidies',
    shortDesc: 'Government support for machinery, training, and funding to strengthen local production.',
    mechanism: 'Lowers production costs and raises efficiency so local goods compete naturally on quality and price.',
    whoBenefits: 'Local producers gain modern tools and skills; consumers enjoy steady or lower prices over time.',
    whoPaysCost: 'Requires public government budget funding and careful oversight.',
    visualFocus: 'Productivity Lift Curve',
  },
  {
    id: 'dumping',
    name: 'Dumping',
    shortDesc: 'Selling goods abroad at a lower price than in the exporter’s home market.',
    mechanism: 'Used to capture foreign market share quickly or clear excess inventory, often undercutting local rivals.',
    whoBenefits: 'Foreign consumers temporarily see low prices; exporting firms gain market share.',
    whoPaysCost: 'Domestic industries in the importing country risk closure if unable to match below-cost pricing.',
    visualFocus: 'Dual-Market Price Gap',
  },
  {
    id: 'exchange-rate',
    name: 'Exchange Rate Fluctuations',
    shortDesc: 'Shifts in the value of one currency compared with another.',
    mechanism: 'A weaker local currency makes exports cheaper for foreign buyers but makes imported materials more expensive.',
    whoBenefits: 'Exporters gain price competitiveness when local currency weakens; importers benefit when it strengthens.',
    whoPaysCost: 'Importers and borrowers in foreign currencies face sudden cost increases when local currency weakens.',
    visualFocus: 'Currency Balance Scale',
  },
  {
    id: 'bureaucracy',
    name: 'Complicated Bureaucracy',
    shortDesc: 'Complex permits, overlapping inspections, and slow customs procedures.',
    mechanism: 'Delays shipments at ports, adds administrative fees, and discourages timely cross-border trade.',
    whoBenefits: 'Few economic participants benefit from unnecessary delays.',
    whoPaysCost: 'Both exporters and importers pay higher transaction costs, reducing overall trade competitiveness.',
    visualFocus: 'Port Clearance Bottleneck',
  },
];

export interface FactoryNode {
  id: string;
  label: string;
  x: number;
  y: number;
  category: string;
  explanation: string;
  tradeImpact: string;
}

export const INDUSTRIAL_NODES: FactoryNode[] = [
  {
    id: 'coal',
    label: 'Coal',
    x: 110,
    y: 265,
    category: 'Energy Resource',
    explanation: 'Britain possessed abundant, accessible coal reserves near waterways and industrial towns.',
    tradeImpact: 'Provided continuous high-heat fuel that freed factories from relying solely on rivers or wood.',
  },
  {
    id: 'iron',
    label: 'Iron',
    x: 245,
    y: 265,
    category: 'Structural Material',
    explanation: 'Coal-smelted iron enabled strong boilers, gears, looms, bridges, and rails.',
    tradeImpact: 'Turned Britain into a producer of durable industrial machinery and transport infrastructure.',
  },
  {
    id: 'steam-engine',
    label: 'Steam Engine',
    x: 390,
    y: 165,
    category: 'Core Invention (James Watt)',
    explanation: 'James Watt’s improved steam engine converted coal energy into steady rotary motion.',
    tradeImpact: 'Multiplied human and water power, allowing mechanized factories to run day and night.',
  },
  {
    id: 'factory',
    label: 'Mechanized Factory',
    x: 560,
    y: 165,
    category: 'Mass Production',
    explanation: 'Power looms and spinning machines gathered workers under one roof for standardized output.',
    tradeImpact: 'Production output rose far beyond what domestic British households could consume alone.',
  },
  {
    id: 'raw-materials',
    label: 'Raw Materials',
    x: 390,
    y: 315,
    category: 'Global Inputs',
    explanation: 'Factories needed vast steady imports of cotton, dyes, rubber, and minerals from overseas.',
    tradeImpact: 'Drove colonial and international trade networks to supply raw commodities to European mills.',
  },
  {
    id: 'international-markets',
    label: 'International Markets',
    x: 730,
    y: 165,
    category: 'Global Export Expansion',
    explanation: 'Mass-produced textiles and metal goods required overseas buyers to absorb rising factory surpluses.',
    tradeImpact: 'Reshaped global trade: industrial nations exported finished goods while seeking raw materials abroad.',
  },
];

export interface DepressionStage {
  step: number;
  year: string;
  title: string;
  summary: string;
  causalLink: string;
  severity: number; // conceptual index for chart visualization (not fabricated stats)
}

export const GREAT_DEPRESSION_CHAIN: DepressionStage[] = [
  {
    step: 1,
    year: '1918',
    title: 'Post-WWI Destruction in Europe',
    summary: 'World War I damaged factories, railways, farms, and infrastructure across Europe.',
    causalLink: 'Destroyed productive capacity meant European nations had to borrow heavily to rebuild.',
    severity: 85,
  },
  {
    step: 2,
    year: '1919–1924',
    title: 'War Debts & Reconstruction',
    summary: 'Heavy war debts and reconstruction costs strained national budgets and financial stability.',
    causalLink: 'Debt burdens and inflation reduced households’ ability to buy everyday goods.',
    severity: 76,
  },
  {
    step: 3,
    year: 'Mid-1920s',
    title: 'Weak Global Purchasing Power',
    summary: 'Consumers and businesses across many regions lacked strong income to absorb rising global supply.',
    causalLink: 'To shield struggling local industries from foreign goods, governments turned inward.',
    severity: 68,
  },
  {
    step: 4,
    year: 'Late 1920s',
    title: 'Protectionist Policies & High Import Tariffs',
    summary: 'Countries raised high import tariffs to block foreign competitors from domestic markets.',
    causalLink: 'Trading partners responded by raising their own tariffs in return.',
    severity: 55,
  },
  {
    step: 5,
    year: '1929–1930',
    title: 'Retaliatory Trade Wars',
    summary: 'Tit-for-tat tariff barriers spread across major economies.',
    causalLink: 'Cross-border shipping became prohibitively expensive, shrinking trade volumes.',
    severity: 40,
  },
  {
    step: 6,
    year: '1930–1931',
    title: 'Reduced Exports & Imports',
    summary: 'Both industrial exports and raw-material imports fell sharply around the world.',
    causalLink: 'Without buyers abroad or affordable materials, factories had to cut production.',
    severity: 28,
  },
  {
    step: 7,
    year: '1931–1932',
    title: 'Factory Closures & Unemployment',
    summary: 'Businesses closed doors and millions of workers lost wages across continents.',
    causalLink: 'Widespread hardship deepened the economic collapse into a global crisis.',
    severity: 20,
  },
  {
    step: 8,
    year: '1929–1933',
    title: 'The Great Depression',
    summary: 'Triggered alongside the 1929 financial crash, falling trade and output produced severe global contraction.',
    causalLink: 'Prolonged unemployment and despair eroded public trust in existing institutions.',
    severity: 15,
  },
  {
    step: 9,
    year: '1930s',
    title: 'Growth of Radical Political Movements',
    summary: 'Economic distress created fertile ground for extreme nationalist and authoritarian movements.',
    causalLink: 'Aggressive expansionism and shattered international cooperation escalated global conflict.',
    severity: 18,
  },
  {
    step: 10,
    year: 'Late 1930s',
    title: 'Tensions Preceding World War II',
    summary: 'Economic rivalry, rearmament, and diplomatic breakdown pushed nations toward World War II.',
    causalLink: 'Demonstrated how collapsing trade and cooperation can destabilize global peace.',
    severity: 12,
  },
];

export interface CommerceTransactionType {
  code: 'B2B' | 'B2C' | 'C2C' | 'C2B';
  title: string;
  parties: string;
  definition: string;
  exampleTitle: string;
  exampleDetail: string;
  flowFrom: string;
  flowTo: string;
}

export const COMMERCE_TYPES: CommerceTransactionType[] = [
  {
    code: 'B2B',
    title: 'Business to Business',
    parties: 'Company → Company',
    definition: 'Electronic transactions between businesses, such as manufacturers, wholesalers, and retailers.',
    exampleTitle: 'Coffee Roaster Ordering Packaging & Beans Online',
    exampleDetail: 'A café chain purchases roasted coffee beans and biodegradable cups in bulk from an agricultural supplier portal.',
    flowFrom: 'Wholesale Supplier',
    flowTo: 'Retail Business',
  },
  {
    code: 'B2C',
    title: 'Business to Consumer',
    parties: 'Company → Individual Buyer',
    definition: 'Businesses selling finished goods or digital services directly to individual shoppers online.',
    exampleTitle: 'Official Brand Storefront or Online Bookstore',
    exampleDetail: 'A student orders a backpack or digital study guide directly from a store’s web or mobile storefront.',
    flowFrom: 'Online Brand Store',
    flowTo: 'Individual Customer',
  },
  {
    code: 'C2C',
    title: 'Consumer to Consumer',
    parties: 'Individual → Individual',
    definition: 'Individuals buying and selling goods with one another through online marketplaces or community platforms.',
    exampleTitle: 'Pre-Loved Textbook & Craft Marketplace',
    exampleDetail: 'A student sells used Grade 8 reference books or handmade crafts to another user via a marketplace app.',
    flowFrom: 'Individual Seller',
    flowTo: 'Individual Buyer',
  },
  {
    code: 'C2B',
    title: 'Consumer to Business',
    parties: 'Individual → Company',
    definition: 'Individuals offering skills, creative work, feedback, or products that businesses purchase.',
    exampleTitle: 'Freelance Illustrator Selling Designs to a Brand',
    exampleDetail: 'An independent student designer or photographer licenses custom artwork or product reviews to a company.',
    flowFrom: 'Independent Creator',
    flowTo: 'Hiring Company',
  },
];
