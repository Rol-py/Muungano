// `x`/`y` are percentages (0-100) positioning each pin on the custom
// stylized SVG map in InteractiveMap.jsx — this is an illustrative map,
// not a geographically precise one.
export const mapLocations = [
  {
    id: 'loc-tanganyika',
    name: 'Tanganyika (Bara)',
    type: 'region',
    x: 38,
    y: 46,
    description:
      'Sehemu kubwa ya bara, iliyopata uhuru wake mnamo 1961 chini ya uongozi wa Julius Nyerere.',
    notes:
      'Baadaye ilijiunga na Zanzibar kuunda Jamhuri ya Muungano wa Tanzania mnamo 1964.',
    relatedEvents: ['tl-1961', 'tl-1964-apr'],
  },
  {
    id: 'loc-zanzibar',
    name: 'Zanzibar',
    type: 'region',
    x: 78,
    y: 42,
    description:
      'Kisiwa kilichopata uhuru wake mnamo 1963, na kupitia Mapinduzi mnamo 1964.',
    notes: 'Kiliungana na Tanganyika kuunda Muungano baada ya Mapinduzi ya Januari 1964.',
    relatedEvents: ['tl-1963', 'tl-1964-jan', 'tl-1964-apr'],
  },
  {
    id: 'loc-dodoma',
    name: 'Dodoma — Makao Makuu',
    type: 'capital',
    x: 46,
    y: 55,
    description: 'Makao makuu rasmi ya Jamhuri ya Muungano wa Tanzania.',
    notes: 'Kituo cha kisiasa na kiutawala cha taifa.',
    relatedEvents: [],
  },
  {
    id: 'loc-dar',
    name: 'Dar es Salaam',
    type: 'historical',
    x: 62,
    y: 62,
    image: '/images/timeline/tl-modern-tanzania.jpg',
    description: 'Mji mkuu wa zamani na kitovu cha harakati za uhuru wa Tanganyika.',
    notes: 'Mahali ambapo Hati ya Muungano ilitiwa saini mnamo Aprili 1964.',
    relatedEvents: ['tl-1964-apr'],
  },
  {
    id: 'loc-znz-town',
    name: 'Mji Mkongwe, Zanzibar',
    type: 'historical',
    x: 76,
    y: 48,
    description: 'Kitovu cha kihistoria cha Zanzibar, mahali pa Mapinduzi ya 1964.',
    notes: 'Tovuti ya Urithi wa Dunia wa UNESCO.',
    relatedEvents: ['tl-1964-jan'],
  },
  {
    id: 'loc-union-bldg',
    name: 'Ikulu ya Muungano',
    type: 'institution',
    x: 64,
    y: 66,
    description: 'Ofisi kuu ya Rais wa Jamhuri ya Muungano wa Tanzania.',
    notes: 'Taasisi muhimu ya uongozi wa kitaifa.',
    relatedEvents: [],
  },
];

export const LOCATION_TYPE_LABELS = {
  region: 'Mkoa / Eneo',
  capital: 'Makao Makuu',
  historical: 'Eneo la Kihistoria',
  institution: 'Taasisi',
};
