// Sample gallery entries. `src: null` means the image hasn't been added
// yet — MediaPlaceholder will render a labeled placeholder instead of
// breaking the layout. Once a real file is placed at the given path,
// just set `src` to that path (e.g. "/images/gallery/nyerere-karume-1964.jpg").
export const CATEGORIES = [
  { value: 'all', label: 'Zote' },
  { value: 'uhuru', label: 'Uhuru' },
  { value: 'muungano', label: 'Muungano' },
  { value: 'viongozi', label: 'Viongozi' },
  { value: 'jamii', label: 'Jamii' },
];

export const galleryImages = [
  {
    id: 'gal-1',
    title: 'Sherehe za Uhuru wa Tanganyika, 1961',
    description: 'Wananchi wakisherehekea uhuru huko Dar es Salaam.',
    category: 'uhuru',
    src: '/images/gallery/tl-1964-ind.jpg',
    expectedPath: '/images/gallery/uhuru-tanganyika-1961.jpg',
  },
  {
    id: 'gal-2',
    title: 'Sherehe za Uhuru wa Zanzibar, 1963',
    description: 'Maandamano ya kihistoria Zanzibar Town.',
    category: 'uhuru',
    src: '/images/timeline/zanzibar-tl-1963.jpg',
    expectedPath: '/images/gallery/uhuru-zanzibar-1963.jpg',
  },
  {
    id: 'gal-3',
    title: 'Kutiwa Saini kwa Hati ya Muungano',
    description: 'Julius Nyerere na Abeid Karume, Aprili 1964.',
    category: 'muungano',
    src: '/images/gallery/hati_ya_muungano.jpg',
    expectedPath: '/images/gallery/hati-ya-muungano-1964.jpg',
  },
  {
    id: 'gal-4',
    title: 'Mwalimu Julius Nyerere',
    description: 'Rais wa kwanza wa Jamhuri ya Muungano wa Tanzania.',
    category: 'viongozi',
    src: '/images/heroes/julius_nyerere_photo.jpg',
    expectedPath: '/images/gallery/julius-nyerere-portrait.jpg',
  },
  {
    id: 'gal-5',
    title: 'Rais Abeid Amani Karume',
    description: 'Rais wa kwanza wa Zanzibar baada ya Mapinduzi.',
    category: 'viongozi',
    src: null,
    expectedPath: '/images/gallery/abeid-karume-portrait.jpg',
  },
  {
    id: 'gal-6',
    title: 'Maadhimisho ya Muungano, Dodoma',
    description: 'Sherehe za kitaifa za miaka ya Muungano.',
    category: 'jamii',
    src: '/images/gallery/hero-union3.jpg',
    expectedPath: '/images/gallery/maadhimisho-dodoma.jpg',
  },
  {
    id: 'gal-7',
    title: 'Wanafunzi Wakijifunza Historia',
    description:
      'Kikundi cha wanafunzi wa vyuo vikuu wakichunguza kumbukumbu za Muungano.',
    category: 'jamii',
    src: null,
    expectedPath: '/images/gallery/wanafunzi-historia.jpg',
  },
  {
    id: 'gal-8',
    title: 'Bendera ya Muungano',
    description: 'Bendera ya Tanzania ikipepea juu ya jengo la kihistoria.',
    category: 'muungano',
    src: '/images/gallery/Tanzania_flag.jpg',
    expectedPath: '/images/gallery/bendera-tanzania.jpg',
  },
];
