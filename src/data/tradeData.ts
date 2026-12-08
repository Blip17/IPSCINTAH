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
    region: 'Kepulauan Indonesia Timur',
    coords: [-1.5, 127.8],
    role: 'Asal-usul cengkeh dan pala. Wilayah penghasil utama rempah dunia.',
    products: ['Cengkeh', 'Pala', 'Fuli (Bunga Pala)'],
    geographicalImportance:
      'Tanah pulau vulkanik, curah hujan tropis, dan angin laut menjadikan Maluku tanah kelahiran alami yang langka bagi tanaman cengkeh dan pala.',
    relationship:
      'Memasok rempah-rempah aromatik bernilai tinggi yang dikirim ke barat menuju pelabuhan pengumpul di pesisir utara Jawa.',
    shortExplanation:
      'Titik awal paling timur dari Jalur Rempah maritim, tempat rempah langka mulai memasuki jaringan pelayaran antarpulau.',
    detailedNotes:
      'Karena cengkeh dan pala awalnya hanya tumbuh secara alami di pulau-pulau tertentu di Maluku, permintaan dunia mengalir melintasi samudra menuju kepulauan timur ini.',
    category: 'production',
    illustrationType: 'cloves',
  },
  {
    id: 'java-north',
    order: 2,
    name: 'Pesisir Utara Jawa',
    region: 'Pelabuhan Pesisir Jawa',
    coords: [-6.8, 110.4],
    role: 'Pelabuhan pengumpul dan pusat logistik. Kapal memuat rempah serta mengisi kembali beras dan air tawar.',
    products: ['Beras & Perbekalan', 'Air Tawar', 'Rempah Terkumpul'],
    geographicalImportance:
      'Pelabuhan-pelabuhan terlindung di sepanjang Laut Jawa menawarkan tempat berlabuh yang tenang serta wilayah pedalaman agraris yang subur.',
    relationship:
      'Menerima rempah dari Maluku dan membekali kapal-kapal dengan beras serta logistik untuk pelayaran menuju Selat Malaka.',
    shortExplanation:
      'Pusat pasokan maritim penting tempat kapal-kapal pengangkut rempah memuat bahan makanan, air bersih, dan muatan regional.',
    detailedNotes:
      'Pelayaran samudra jarak jauh sangat bergantung pada logistik yang andal. Pelabuhan di utara Jawa menghubungkan penghasil rempah di timur dengan jalur laut di barat.',
    category: 'logistics',
    illustrationType: 'port',
  },
  {
    id: 'malacca',
    order: 3,
    name: 'Selat Malaka',
    region: 'Koridor Maritim Asia Tenggara',
    coords: [2.2, 102.2],
    role: 'Gerbang maritim strategis yang menghubungkan Samudra Hindia dan Laut Tiongkok Selatan. Titik temu utama pedagang Tiongkok, India, dan Arab.',
    products: ['Rempah-Rempah', 'Keramik & Sutra Tiongkok', 'Tekstil India'],
    geographicalImportance:
      'Alur laut sempit yang terlindung dan menyalurkan kapal-kapal antara Samudra Hindia dan Asia Timur mengikuti arah angin muson musiman.',
    relationship:
      'Menghubungkan pelabuhan Nusantara dengan jalur pelayaran Samudra Hindia menuju Gujarat dan Malabar di India.',
    shortExplanation:
      'Persimpangan perdagangan maritim Asia tempat angin muson mempertemukan pedagang dari tiga peradaban besar.',
    detailedNotes:
      'Para pedagang menunggu di pelabuhan-pelabuhan aman di sepanjang selat hingga angin muson berbalik arah, menjadikan kawasan ini pusat pertukaran kosmopolitan.',
    category: 'gateway',
    illustrationType: 'strait',
  },
  {
    id: 'india',
    order: 4,
    name: 'India (Malabar / Gujarat)',
    region: 'Pesisir Barat Samudra Hindia',
    coords: [15.5, 73.8],
    role: 'Perantara perdagangan Samudra Hindia. Pedagang menukar rempah dengan kain dan tekstil.',
    products: ['Kain Katun & Tekstil Celup', 'Lada Hitam', 'Rempah-Rempah'],
    geographicalImportance:
      'Terletak strategis di tepi Laut Arab, memudahkan penyeberangan musiman baik ke Asia Tenggara maupun ke Timur Tengah.',
    relationship:
      'Berperan sebagai jembatan krusial antara pedagang rempah Asia Tenggara dengan kapal-kapal menuju Teluk Persia dan Laut Merah.',
    shortExplanation:
      'Kota-kota pelabuhan India menyalurkan rempah Nusantara ke jaringan perdagangan Samudra Hindia yang lebih luas, terutama ditukar dengan kain tenun.',
    detailedNotes:
      'Tekstil dari Gujarat dan Malabar sangat diminati di seluruh Nusantara, menciptakan pertukaran dua arah yang saling menguatkan.',
    category: 'intermediary',
    illustrationType: 'textiles',
  },
  {
    id: 'persian-gulf',
    order: 5,
    name: 'Teluk Persia',
    region: 'Koridor Laut Arab Utara',
    coords: [26.5, 55.2],
    role: 'Jalur distribusi utara menuju Timur Tengah.',
    products: ['Rempah-Rempah', 'Mutiara', 'Karpet & Perak'],
    geographicalImportance:
      'Teluk laut terlindung yang menjorok jauh ke daratan menuju Mesopotamia, Persia, dan kota-kota darat Timur Tengah.',
    relationship:
      'Mengangkut muatan dari pelabuhan India ke arah utara menuju jaringan niaga Asia Barat, bersisian dengan cabang Laut Merah.',
    shortExplanation:
      'Salah satu dari dua koridor laut utama di Asia Barat yang membawa rempah Samudra Hindia menuju pasar Mediterania.',
    detailedNotes:
      'Catatan: Jalur perdagangan bercabang di sebelah barat India—sebagian kapal masuk ke Teluk Persia, sementara lainnya berlayar menuju Laut Merah.',
    category: 'gateway',
    illustrationType: 'gulf',
  },
  {
    id: 'red-sea',
    order: 6,
    name: 'Laut Merah',
    region: 'Koridor Laut Arab–Afrika',
    coords: [20.5, 38.8],
    role: 'Jalur maritim selatan yang menghubungkan Samudra Hindia ke Mesir dan kawasan sekitarnya.',
    products: ['Rempah-Rempah', 'Getah Aromatik & Kemenyan', 'Emas & Gading'],
    geographicalImportance:
      'Saluran laut memanjang yang membawa kargo maritim langsung menuju Lembah Sungai Nil dan Afrika timur laut.',
    relationship:
      'Menghubungkan jalur pelayaran Samudra Hindia secara langsung dengan transportasi sungai dan darat Mesir menuju Kairo dan Aleksandria.',
    shortExplanation:
      'Koridor maritim selatan yang membawa rempah semakin dekat dengan dunia Mediterania melalui Mesir.',
    detailedNotes:
      'Pelayaran melintasi Laut Merah memungkinkan barang tetap berada di atas kapal lebih jauh ke barat sebelum pemindahan darat singkat menuju Sungai Nil.',
    category: 'gateway',
    illustrationType: 'sea',
  },
  {
    id: 'egypt',
    order: 7,
    name: 'Mesir (Aleksandria / Kairo)',
    region: 'Delta Nil & Mediterania Timur',
    coords: [30.8, 30.6],
    role: 'Pusat perdagangan perantara utama tempat rempah didistribusikan kepada pedagang Eropa.',
    products: ['Rempah-Rempah', 'Barang Kaca', 'Wol & Perak Mediterania'],
    geographicalImportance:
      'Berada tepat di antara Laut Merah dan Laut Mediterania, menjembatani pelayaran Samudra Hindia dengan kota-kota maritim Eropa.',
    relationship:
      'Menerima pasokan rempah melalui Laut Merah dan menyerahkannya di Aleksandria kepada kapal-kapal Venesia dan Mediterania.',
    shortExplanation:
      'Simpul alih muat vital yang menghubungkan jaringan laut Asia dan Timur Tengah dengan pedagang Eropa di Laut Mediterania.',
    detailedNotes:
      'Karena setiap pedagang perantara menambahkan biaya angkut, pajak, dan bongkar muat, harga rempah meningkat sangat tinggi saat tiba di Aleksandria.',
    category: 'intermediary',
    illustrationType: 'caravan',
  },
  {
    id: 'venice',
    order: 8,
    name: 'Eropa Selatan (Venesia)',
    region: 'Adriatik Utara / Mediterania',
    coords: [45.4, 12.3],
    role: 'Pasar distribusi akhir utama tempat rempah-rempah mencapai konsumen Eropa.',
    products: ['Rempah Impor', 'Perak & Kayu Eropa', 'Kain Wol'],
    geographicalImportance:
      'Republik maritim di ujung Laut Adriatik dengan jalur dagang langsung melintasi celah Pegunungan Alpen ke Eropa Tengah.',
    relationship:
      'Membeli rempah dari pelabuhan Mesir seperti Aleksandria lalu menyebarkannya ke berbagai kerajaan di Eropa.',
    shortExplanation:
      'Gerbang masuk Eropa tempat rempah Indonesia tiba dengan harga sangat mahal untuk bumbu masakan, obat-obatan, dan pengawet makanan.',
    detailedNotes:
      'Tingginya permintaan di Eropa serta keinginan mencapai sumber rempah secara langsung kelak mendorong lahirnya ekspedisi samudra bangsa Eropa.',
    category: 'market',
    illustrationType: 'europe',
  },
];

// Titik jalur maritim antarpulau untuk animasi pelayaran pesisir yang halus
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
    islandRegion: 'Sumatra Bagian Selatan',
    spice: 'Lada Hitam',
    coords: [-5.4, 105.2],
    locationSummary: 'Ujung selatan Pulau Sumatra yang berbatasan langsung dengan Selat Sunda.',
    historicalSignificance:
      'Menjadi salah satu kawasan pengekspor lada utama yang menghubungkan Sumatra dengan jalur pelayaran Jawa dan Selat Sunda.',
    whyProducer:
      'Curah hujan tropis yang lembap, dataran rendah yang subur, serta kedekatan dengan Selat Sunda memudahkan petani menanam lada rambat dan mengirimkan hasil panen dengan cepat.',
    climateSoil: 'Iklim muson tropis hangat dengan tanah vulkanik dan aluvial yang memiliki drainase baik.',
    tradeRole: 'Sumber utama lada hitam yang diperdagangkan ke pasar Asia maupun Eropa.',
    image: MUSEUM_ASSETS.pepperArchipelago,
  },
  {
    number: 2,
    id: 'bangka-belitung',
    name: 'Bangka Belitung',
    islandRegion: 'Lepas Pantai Timur Sumatra',
    spice: 'Lada Putih',
    coords: [-2.4, 106.5],
    locationSummary: 'Kepulauan kembar yang terletak di koridor maritim antara Sumatra dan Kalimantan.',
    historicalSignificance:
      'Termasyhur sebagai penghasil lada putih berkualitas tinggi yang diolah dengan merendam buah lada matang di aliran air tawar jernih.',
    whyProducer:
      'Aliran sungai air tawar yang bersih untuk proses pengolahan, tanah lempung berpasir, dan posisi strategis dekat rute pelayaran Selat Malaka.',
    climateSoil: 'Iklim maritim tropis dengan banyak aliran air tawar yang penting bagi pengolahan lada putih.',
    tradeRole: 'Memasok lada putih unggulan yang bernilai tinggi karena cita rasanya lebih halus dan berwarna cerah.',
    image: MUSEUM_ASSETS.pepperArchipelago,
  },
  {
    number: 3,
    id: 'ternate-tidore',
    name: 'Ternate dan Tidore',
    islandRegion: 'Maluku Utara',
    spice: 'Cengkeh',
    coords: [0.75, 127.38],
    locationSummary: 'Sepasang pulau gunung api kerucut di lepas pantai barat Halmahera, Maluku Utara.',
    historicalSignificance:
      'Pusat kesultanan maritim berpengaruh yang penguasaan atas cengkehnya menarik pedagang dari Jawa, Arab, Tiongkok, hingga bangsa Eropa.',
    whyProducer:
      'Lereng gunung api yang kaya mineral berpadu dengan kelembapan khatulistiwa yang disejukkan angin laut menciptakan kondisi alami yang unik.',
    climateSoil: 'Lereng abu vulkanik subur dengan kehangatan khatulistiwa dan kabut laut yang stabil.',
    tradeRole: 'Sumber asli dunia bagi kuncup bunga cengkeh aromatik.',
    image: MUSEUM_ASSETS.malukuSpices,
  },
  {
    number: 4,
    id: 'banda-islands',
    name: 'Kepulauan Banda',
    islandRegion: 'Maluku Tengah',
    spice: 'Pala',
    coords: [-4.52, 129.9],
    locationSummary: 'Gugusan pulau vulkanik kecil di tengah Laut Banda.',
    historicalSignificance:
      'Tanah asal asli pala dan fuli di dunia, menjadikan kepulauan mungil ini pusat persaingan perdagangan internasional yang sengit.',
    whyProducer:
      'Tanah pulau vulkanik yang dalam, kanopi pohon pelindung tropis, dan angin samudra di sekelilingnya menopang pertumbuhan pohon pala secara istimewa.',
    climateSoil: 'Tanah pulau vulkanik yang dipelihara oleh udara laut khatulistiwa.',
    tradeRole: 'Sumber historis eksklusif bagi biji pala maupun fuli merah.',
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
  // A. JALUR SUTRA DARAT (1–8)
  {
    number: 1,
    id: 'changan',
    name: "Chang'an (Xi'an), Tiongkok",
    region: 'Titik Awal Timur',
    type: 'land',
    coords: [34.26, 108.94],
    role: 'Asal dan pusat produksi sutra serta keramik porselen.',
    goods: ['Kain Sutra Tenun', 'Porselen & Keramik', 'Barang Lak'],
    geographyNote: 'Ibu kota kekaisaran di Lembah Sungai Wei yang subur, menjadi titik tolak kafilah darat ke arah barat.',
  },
  {
    number: 2,
    id: 'dunhuang',
    name: 'Dunhuang, Tiongkok',
    region: 'Gerbang Koridor Hexi',
    type: 'land',
    coords: [40.14, 94.66],
    role: 'Kota oasis dan titik percabangan dekat Gurun Taklamakan.',
    goods: ['Sutra', 'Batu Giok', 'Naskah & Bekal Kafilah'],
    geographyNote: 'Oasis gurun tempat kafilah bersiap sebelum bercabang ke jalur utara atau selatan mengelilingi Gurun Taklamakan yang ekstrem.',
  },
  {
    number: 3,
    id: 'kashgar',
    name: 'Kashgar',
    region: 'Tepi Cekungan Tarim',
    type: 'land',
    coords: [39.47, 75.99],
    role: 'Titik pertemuan jalur utara dan jalur selatan.',
    goods: ['Sutra', 'Rempah-Rempah', 'Kuda & Buah Kering'],
    geographyNote: 'Persimpangan oasis di kaki Pegunungan Pamir tempat jalur gurun utara dan selatan bertemu kembali.',
  },
  {
    number: 4,
    id: 'samarkand',
    name: 'Samarkand, Asia Tengah',
    region: 'Transoxiana',
    type: 'land',
    coords: [39.65, 66.96],
    role: 'Kota perdagangan kafilah utama.',
    goods: ['Sutra', 'Kertas', 'Barang Kaca & Perak'],
    geographyNote: 'Oasis sungai yang subur dan mempertemukan pedagang kafilah Tiongkok, Persia, India, serta stepa Asia Tengah.',
  },
  {
    number: 5,
    id: 'persia',
    name: 'Persia',
    region: 'Dataran Tinggi Iran',
    type: 'land',
    coords: [32.65, 51.67],
    role: 'Penghubung penting di kawasan Timur Tengah.',
    goods: ['Karpet', 'Batu Pirus', 'Sutra & Kerajinan Logam'],
    geographyNote: 'Dataran tinggi yang menghubungkan jalur kafilah Asia Tengah secara langsung menuju Mesopotamia dan Mediterania.',
  },
  {
    number: 6,
    id: 'antioch',
    name: 'Antiokhia, Suriah',
    region: 'Pesisir Mediterania Timur',
    type: 'land',
    coords: [36.2, 36.16],
    role: 'Titik niaga pesisir Laut Mediterania.',
    goods: ['Sutra Timur', 'Minyak Zaitun', 'Kaca Mediterania'],
    geographyNote: 'Gerbang sungai dan pelabuhan tempat barang dagangan darat dari Asia mencapai jalur pelayaran Laut Mediterania.',
  },
  {
    number: 7,
    id: 'anatolia',
    name: 'Anatolia, Turki',
    region: 'Asia Kecil',
    type: 'land',
    coords: [38.9, 34.8],
    role: 'Jembatan darat antara Asia dan Eropa.',
    goods: ['Tekstil', 'Karpet', 'Logam & Biji-Bijian'],
    geographyNote: 'Koridor dataran tinggi semenanjung yang membawa jaringan kafilah ke barat menuju Selat Bosporus.',
  },
  {
    number: 8,
    id: 'constantinople',
    name: 'Konstantinopel (Istanbul)',
    region: 'Selat Bosporus',
    type: 'land',
    coords: [41.01, 28.98],
    role: 'Gerbang utama penghubung Asia dan Eropa.',
    goods: ['Sutra', 'Rempah-Rempah', 'Koin Emas & Kayu'],
    geographyNote: 'Mengapit selat yang menghubungkan Laut Hitam dan Mediterania, menjembatani rute darat Asia dengan pasar Eropa.',
  },
  // B. JALUR SUTRA MARITIM (9–14)
  {
    number: 9,
    id: 'guangzhou-quanzhou',
    name: 'Guangzhou / Quanzhou, Tiongkok',
    region: 'Pesisir Laut Tiongkok Selatan',
    type: 'maritime',
    coords: [23.13, 113.26],
    role: 'Pelabuhan keberangkatan utama di Tiongkok.',
    goods: ['Porselen', 'Sutra', 'Teh'],
    geographyNote: 'Pelabuhan laut dalam di selatan Tiongkok yang memberangkatkan kapal jung samudra mengikuti angin muson musim dingin.',
  },
  {
    number: 10,
    id: 'silk-malacca',
    name: 'Selat Malaka',
    region: 'Alur Laut Asia Tenggara',
    type: 'maritime',
    coords: [2.2, 102.2],
    role: 'Gerbang maritim Asia Tenggara.',
    goods: ['Porselen Tiongkok', 'Rempah Nusantara', 'Damar & Kemenyan Hutan'],
    geographyNote: 'Jalur laut sempit vital yang menyambungkan Laut Tiongkok Selatan dengan Samudra Hindia.',
  },
  {
    number: 11,
    id: 'sri-lanka',
    name: 'Sri Lanka',
    region: 'Samudra Hindia Tengah',
    type: 'maritime',
    coords: [6.93, 79.85],
    role: 'Pulau transit dan titik pertukaran barang.',
    goods: ['Kayu Manis', 'Batu Permata', 'Gading & Sutra'],
    geographyNote: 'Persinggahan tengah samudra tempat armada pelayaran dari Samudra Hindia bagian timur dan barat bertemu.',
  },
  {
    number: 12,
    id: 'calicut',
    name: 'Kalikut, India',
    region: 'Pesisir Malabar',
    type: 'maritime',
    coords: [11.25, 75.78],
    role: 'Pusat perdagangan lada dan tekstil penting.',
    goods: ['Lada Hitam', 'Kain Katun', 'Kayu Jati Kapal'],
    geographyNote: 'Pelabuhan utama di Pesisir Malabar yang menyambut kapal-kapal muson dari Asia Tenggara maupun Jazirah Arab.',
  },
  {
    number: 13,
    id: 'aden',
    name: 'Aden, Yaman',
    region: 'Mulut Laut Merah',
    type: 'maritime',
    coords: [12.78, 45.03],
    role: 'Pelabuhan strategis di dekat pintu masuk Laut Merah.',
    goods: ['Rempah-Rempah', 'Kemenyan Arab', 'Kuda & Kopi'],
    geographyNote: 'Pelabuhan kawah gunung api alami yang menjaga Selat Bab-el-Mandeb menuju perairan Laut Merah.',
  },
  {
    number: 14,
    id: 'jeddah',
    name: 'Jeddah / Laut Merah',
    region: 'Koridor Laut Merah',
    type: 'maritime',
    coords: [21.54, 39.17],
    role: 'Jalur laut menuju Mesir dan kawasan Mediterania.',
    goods: ['Rempah Asia', 'Tekstil', 'Porselen'],
    geographyNote: 'Labuhan di tengah Laut Merah yang menyalurkan muatan maritim ke utara menuju pasar Mesir dan Laut Mediterania.',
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
    title: 'Persimpangan Samudra Strategis',
    summary: 'Indonesia terletak tepat di antara Samudra Hindia dan Samudra Pasifik, menghubungkan pasar maritim terbesar Asia.',
    kingdomExample: 'Baik Sriwijaya maupun Majapahit berdiri di pusat lalu lintas pelayaran timur–barat.',
    causalEffect: 'Setiap kapal jarak jauh yang berlayar antara Tiongkok dan India melewati perairan Nusantara.',
  },
  {
    id: 'malacca-control',
    title: 'Penguasaan Selat Malaka',
    summary: 'Mengendalikan Selat Malaka berarti mengatur urat nadi utama perdagangan laut Asia.',
    kingdomExample: 'Sriwijaya (abad ke-7–13) membangun kemakmurannya dengan mengatur akses pelayaran di selat ini.',
    causalEffect: 'Bea masuk pelabuhan, biaya sandar, dan cukai transit menghasilkan pemasukan kerajaan yang sangat besar.',
  },
  {
    id: 'ports-lanes',
    title: 'Jaringan Pelabuhan & Jalur Pelayaran',
    summary: 'Menghubungkan kepulauan rempah di timur dengan pelabuhan niaga di barat membentuk satu jaringan laut terpadu.',
    kingdomExample: 'Majapahit menyambungkan pelabuhan beras Jawa dengan penghasil rempah Maluku dan pelabuhan regional.',
    causalEffect: 'Jadwal pelayaran yang terkoordinasi menjaga kelancaran distribusi bahan pangan dan rempah bernilai tinggi.',
  },
  {
    id: 'naval-fleets',
    title: 'Armada Angkatan Laut Kuat',
    summary: 'Armada kapal bersenjata berpatroli di jalur laut, mencegah perompakan, dan melindungi kapal dagang yang singgah.',
    kingdomExample: 'Sriwijaya dan Majapahit mengerahkan patroli laut tangkas di selat sempit maupun laut antarpulau.',
    causalEffect: 'Ketika jalur laut aman, pedagang internasional memilih berlabuh dengan penuh kepercayaan.',
  },
  {
    id: 'safe-logistics',
    title: 'Pelabuhan Aman & Logistik Pasokan',
    summary: 'Kapal asing memerlukan air tawar, kayu perbaikan kapal, gudang penyimpanan, serta beras sebelum melanjutkan perjalanan.',
    kingdomExample: 'Pelabuhan pesisir utara Jawa dan Palembang menyediakan tempat berlabuh dan pasokan perbekalan yang andal.',
    causalEffect: 'Layanan logistik yang terpercaya membuat kapal dagang terus kembali setiap musim pelayaran.',
  },
  {
    id: 'monsoon-winds',
    title: 'Angin Muson Musiman',
    summary: 'Angin muson yang berganti arah membawa kapal ke timur pada separuh tahun dan kembali ke barat pada separuh tahun berikutnya.',
    kingdomExample: 'Pedagang singgah di pelabuhan Nusantara saat menunggu perubahan angin, mengubah persinggahan menjadi pasar ramai.',
    causalEffect: 'Masa singgah yang panjang mendorong pertukaran budaya, diplomasi, dan lahirnya kota pelabuhan multietnis.',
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
    name: 'Tarif Impor',
    shortDesc: 'Pajak atau bea masuk yang dikenakan atas barang asing yang masuk ke suatu negara.',
    mechanism: 'Menaikkan harga jual barang impor di pasar lokal sehingga produsen dalam negeri mampu bersaing dari sisi harga.',
    whoBenefits: 'Produsen domestik memperoleh daya saing harga; pemerintah menerima pendapatan bea masuk.',
    whoPaysCost: 'Konsumen dalam negeri membayar harga lebih mahal dan pilihan produk terjangkau berkurang.',
    visualFocus: 'Simulasi Tangga Harga',
  },
  {
    id: 'quota',
    name: 'Kuota Impor',
    shortDesc: 'Pembatasan jumlah fisik maksimum unit barang asing yang diizinkan masuk ke dalam negeri.',
    mechanism: 'Membatasi pasokan impor secara langsung tanpa memandang harga, memicu kelangkaan jika produksi lokal belum mencukupi.',
    whoBenefits: 'Produsen dalam negeri menghadapi persaingan asing yang lebih sedikit dalam jangka pendek.',
    whoPaysCost: 'Konsumen menghadapi harga lebih tinggi dan pasokan terbatas; perusahaan lokal berisiko kurang terdorong berinovasi.',
    visualFocus: 'Gerbang Batas Pasokan',
  },
  {
    id: 'subsidy',
    name: 'Subsidi',
    shortDesc: 'Dukungan pemerintah berupa mesin, pelatihan tenaga kerja, dan pendanaan untuk memperkuat produksi lokal.',
    mechanism: 'Menurunkan biaya produksi per unit serta meningkatkan efisiensi sehingga produk lokal bersaing secara alami dari kualitas dan harga.',
    whoBenefits: 'Produsen lokal memperoleh alat modern dan keterampilan; konsumen menikmati harga stabil atau lebih terjangkau dalam jangka panjang.',
    whoPaysCost: 'Memerlukan alokasi anggaran belanja negara (APBN) di awal serta pengawasan yang ketat.',
    visualFocus: 'Kurva Peningkatan Produktivitas',
  },
  {
    id: 'dumping',
    name: 'Dumping',
    shortDesc: 'Menjual barang di pasar luar negeri lebih murah daripada harga jual di pasar domestik negara pengekspor.',
    mechanism: 'Digunakan untuk merebut pangsa pasar asing dengan cepat atau menghabiskan stok berlebih, sering kali menekan pesaing lokal.',
    whoBenefits: 'Konsumen di negara tujuan sementara mendapat harga murah; perusahaan pengekspor memperluas pangsa pasar.',
    whoPaysCost: 'Industri lokal di negara pengimpor terancam gulung tikar jika tidak sanggup menandingi harga di bawah biaya produksi.',
    visualFocus: 'Kesenjangan Harga Dua Pasar',
  },
  {
    id: 'exchange-rate',
    name: 'Fluktuasi Nilai Tukar',
    shortDesc: 'Perubahan nilai satu mata uang negara dibandingkan dengan mata uang negara lain.',
    mechanism: 'Mata uang lokal yang melemah membuat harga ekspor lebih murah bagi pembeli luar negeri, tetapi membuat bahan baku impor lebih mahal.',
    whoBenefits: 'Eksportir unggul dalam daya saing harga saat mata uang lokal melemah; importir diuntungkan ketika mata uang menguat.',
    whoPaysCost: 'Importir bahan baku serta peminjam berdenominasi valuta asing menanggung lonjakan biaya saat mata uang melemah.',
    visualFocus: 'Neraca Nilai Tukar',
  },
  {
    id: 'bureaucracy',
    name: 'Birokrasi Rumit',
    shortDesc: 'Perizinan berbelit, pemeriksaan tumpang-tindih, dan prosedur kepabeanan yang lambat.',
    mechanism: 'Menahan kapal dan muatan di pelabuhan, menambah biaya administrasi, serta menghambat ketepatan waktu perdagangan lintas negara.',
    whoBenefits: 'Hampir tidak ada pelaku ekonomi produktif yang diuntungkan oleh keterlambatan tak perlu.',
    whoPaysCost: 'Baik eksportir maupun importir menanggung biaya transaksi lebih tinggi sehingga daya saing nasional menurun.',
    visualFocus: 'Hambatan Izin Pelabuhan',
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
    label: 'Batu Bara',
    x: 110,
    y: 265,
    category: 'Sumber Energi',
    explanation: 'Inggris memiliki cadangan batu bara melimpah yang mudah ditambang dekat jalur air dan kota industri.',
    tradeImpact: 'Menyediakan bahan bakar berenergi tinggi secara terus-menerus sehingga pabrik tidak lagi bergantung pada aliran sungai atau kayu bakar.',
  },
  {
    id: 'iron',
    label: 'Besi',
    x: 245,
    y: 265,
    category: 'Material Struktur',
    explanation: 'Peleburan besi dengan batu bara memungkinkan pembuatan ketel uap, roda gigi, mesin tenun, jembatan, dan rel yang kokoh.',
    tradeImpact: 'Menjadikan Inggris produsen utama mesin industri tahan lama dan infrastruktur transportasi.',
  },
  {
    id: 'steam-engine',
    label: 'Mesin Uap',
    x: 390,
    y: 165,
    category: 'Penemuan Inti (James Watt)',
    explanation: 'Mesin uap yang disempurnakan oleh James Watt mengubah energi panas batu bara menjadi gerak putar yang stabil.',
    tradeImpact: 'Melipatgandakan tenaga manusia dan air sehingga pabrik mekanis dapat beroperasi siang dan malam.',
  },
  {
    id: 'factory',
    label: 'Pabrik Mekanis',
    x: 560,
    y: 165,
    category: 'Produksi Massal',
    explanation: 'Alat tenun dan mesin pemintal bertenaga uap memusatkan para pekerja di bawah satu atap untuk menghasilkan barang seragam.',
    tradeImpact: 'Volume produksi melonjak jauh melampaui kemampuan konsumsi rumah tangga Inggris sendiri.',
  },
  {
    id: 'raw-materials',
    label: 'Bahan Baku',
    x: 390,
    y: 315,
    category: 'Pasokan Global',
    explanation: 'Pabrik membutuhkan pasokan impor dalam jumlah besar berupa kapas, pewarna, karet, dan mineral dari seberang lautan.',
    tradeImpact: 'Mendorong jaringan perdagangan internasional dan kolonial untuk memasok komoditas mentah bagi pabrik-pabrik Eropa.',
  },
  {
    id: 'international-markets',
    label: 'Pasar Dunia',
    x: 730,
    y: 165,
    category: 'Ekspansi Ekspor Global',
    explanation: 'Tekstil dan barang logam hasil produksi massal membutuhkan pembeli di luar negeri untuk menyerap surplus pabrik.',
    tradeImpact: 'Mengubah pola perdagangan dunia: negara industri mengekspor barang jadi sambil mencari bahan mentah dari luar negeri.',
  },
];

export interface DepressionStage {
  step: number;
  year: string;
  title: string;
  summary: string;
  causalLink: string;
  severity: number; // indeks ilustratif untuk visualisasi grafik konseptual
}

export const GREAT_DEPRESSION_CHAIN: DepressionStage[] = [
  {
    step: 1,
    year: '1918',
    title: 'Kehancuran Eropa Pasca-PD I',
    summary: 'Perang Dunia I menghancurkan pabrik, jalur kereta api, lahan pertanian, dan infrastruktur di seluruh Eropa.',
    causalLink: 'Rusaknya kapasitas produksi membuat negara-negara Eropa harus berutang besar untuk membangun kembali ekonominya.',
    severity: 85,
  },
  {
    step: 2,
    year: '1919–1924',
    title: 'Utang Perang & Rekonstruksi',
    summary: 'Beban utang perang dan biaya rekonstruksi menekan anggaran negara serta stabilitas keuangan.',
    causalLink: 'Beban utang dan inflasi melemahkan kemampuan rumah tangga dalam membeli kebutuhan sehari-hari.',
    severity: 76,
  },
  {
    step: 3,
    year: 'Pertengahan 1920-an',
    title: 'Lemahnya Daya Beli Global',
    summary: 'Konsumen dan pelaku usaha di berbagai kawasan tidak memiliki daya beli yang kuat untuk menyerap pasokan global.',
    causalLink: 'Untuk melindungi industri dalam negeri yang sedang kesulitan dari barang asing, pemerintah mengambil langkah tertutup.',
    severity: 68,
  },
  {
    step: 4,
    year: 'Akhir 1920-an',
    title: 'Kebijakan Proteksionisme & Tarif Tinggi',
    summary: 'Banyak negara menaikkan tarif impor setinggi mungkin guna membendung produk pesaing asing.',
    causalLink: 'Negara-negara mitra dagang membalas dengan menaikkan tarif impor mereka sendiri.',
    severity: 55,
  },
  {
    step: 5,
    year: '1929–1930',
    title: 'Perang Dagang Balasan',
    summary: 'Hambatan tarif saling balas menyebar di antara negara-negara ekonomi utama dunia.',
    causalLink: 'Pengiriman barang lintas negara menjadi sangat mahal sehingga volume perdagangan internasional menyusut drastis.',
    severity: 40,
  },
  {
    step: 6,
    year: '1930–1931',
    title: 'Menurunnya Ekspor & Impor',
    summary: 'Baik ekspor barang industri maupun impor bahan baku merosot tajam di seluruh dunia.',
    causalLink: 'Tanpa pembeli di luar negeri maupun pasokan bahan terjangkau, pabrik-pabrik terpaksa memangkas produksi.',
    severity: 28,
  },
  {
    step: 7,
    year: '1931–1932',
    title: 'Penutupan Pabrik & Pengangguran',
    summary: 'Banyak usaha gulung tikar dan jutaan pekerja kehilangan penghasilan di berbagai benua.',
    causalLink: 'Kesulitan ekonomi yang meluas memperdalam keruntuhan menjadi krisis global berkepanjangan.',
    severity: 20,
  },
  {
    step: 8,
    year: '1929–1933',
    title: 'Depresi Besar (Great Depression)',
    summary: 'Beriringan dengan krisis pasar modal 1929, jatuhnya perdagangan dan output memicu kontraksi ekonomi global paling parah.',
    causalLink: 'Pengangguran panjang dan keputusasaan mengikis kepercayaan publik terhadap tatanan ekonomi dan politik yang ada.',
    severity: 15,
  },
  {
    step: 9,
    year: '1930-an',
    title: 'Menguatnya Gerakan Politik Radikal',
    summary: 'Tekanan ekonomi menciptakan lahan subur bagi tumbuhnya gerakan nasionalis ekstrem dan pemerintahan otoriter.',
    causalLink: 'Ekspansionisme agresif dan runtuhnya kerja sama internasional memicu ketegangan berskala global.',
    severity: 18,
  },
  {
    step: 10,
    year: 'Akhir 1930-an',
    title: 'Ketegangan Menjelang Perang Dunia II',
    summary: 'Persaingan ekonomi, perlombaan senjata, dan gagalnya diplomasi mendorong bangsa-bangsa menuju Perang Dunia II.',
    causalLink: 'Membuktikan bahwa runtuhnya perdagangan bebas dan kerja sama global dapat mengguncang perdamaian dunia.',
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
    title: 'Bisnis ke Bisnis',
    parties: 'Perusahaan → Perusahaan',
    definition: 'Transaksi elektronik antarperusahaan, seperti produsen, distributor grosir, dan toko ritel.',
    exampleTitle: 'Kedai Kopi Memesan Kemasan & Biji Kopi Secara Daring',
    exampleDetail: 'Sebuah jaringan kedai kopi membeli biji kopi panggang dan gelas ramah lingkungan dalam jumlah besar lewat portal pemasok agribisnis.',
    flowFrom: 'Pemasok Grosir',
    flowTo: 'Usaha Ritel',
  },
  {
    code: 'B2C',
    title: 'Bisnis ke Konsumen',
    parties: 'Perusahaan → Pembeli Individu',
    definition: 'Perusahaan menjual barang jadi atau layanan digital secara langsung kepada pembeli perorangan melalui internet.',
    exampleTitle: 'Toko Resmi Merek atau Toko Buku Daring',
    exampleDetail: 'Seorang siswa memesan tas sekolah atau buku panduan belajar digital langsung dari laman web atau aplikasi resmi toko.',
    flowFrom: 'Toko Resmi Daring',
    flowTo: 'Konsumen Individu',
  },
  {
    code: 'C2C',
    title: 'Konsumen ke Konsumen',
    parties: 'Individu → Individu',
    definition: 'Sesama individu saling berjual beli barang melalui platform lokapasar (marketplace) atau forum komunitas daring.',
    exampleTitle: 'Jual Beli Buku Bekas & Kerajinan Tangan',
    exampleDetail: 'Seorang pelajar menjual buku referensi kelas 8 bekas pakai atau kerajinan buatan tangan kepada pengguna lain di aplikasi marketplace.',
    flowFrom: 'Penjual Individu',
    flowTo: 'Pembeli Individu',
  },
  {
    code: 'C2B',
    title: 'Konsumen ke Bisnis',
    parties: 'Individu → Perusahaan',
    definition: 'Individu menawarkan keahlian, karya kreatif, ulasan, atau produk agar dibeli dan dimanfaatkan oleh perusahaan.',
    exampleTitle: 'Ilustrator Lepas Menjual Desain ke Perusahaan',
    exampleDetail: 'Seorang desainer muda atau fotografer independen melisensikan karya ilustrasi khusus kepada perusahaan pakaian atau media.',
    flowFrom: 'Kreator Independen',
    flowTo: 'Perusahaan Pembeli',
  },
];
