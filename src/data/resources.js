export const RESOURCE_CATEGORIES = [
  { value: 'all', label: 'Zote' },
  { value: 'documents', label: 'Hati' },
  { value: 'books', label: 'Vitabu' },
  { value: 'articles', label: 'Makala' },
  { value: 'records', label: 'Kumbukumbu' },
  { value: 'government', label: 'Machapisho ya Serikali' },
];

export const resources = [
  {
    id: 'res-1',
    title: 'Hati ya Muungano wa Tanganyika na Zanzibar (1964)',
    category: 'documents',
    type: 'PDF',
    description: 'Nakala ya hati asilia iliyotia saini Muungano.',
    file: null,
    expectedPath: '/downloads/hati-ya-muungano-1964.pdf',
  },
  {
    id: 'res-2',
    title: 'Katiba ya Jamhuri ya Muungano wa Tanzania',
    category: 'government',
    type: 'PDF',
    description: 'Nakala rasmi ya Katiba ya sasa.',
    file: null,
    expectedPath: '/downloads/katiba-ya-tanzania.pdf',
  },
  {
    id: 'res-3',
    title: 'Freedom and Unity — Julius K. Nyerere',
    category: 'books',
    type: 'Kitabu',
    description:
      'Mkusanyiko wa hotuba na maandishi ya Mwalimu Nyerere kuhusu uhuru na umoja.',
    file: null,
    expectedPath: '/downloads/freedom-and-unity.pdf',
  },
  {
    id: 'res-4',
    title: 'Makala: Miaka 60 ya Muungano',
    category: 'articles',
    type: 'Makala',
    description: 'Uchambuzi wa kitaaluma kuhusu mafanikio na changamoto za Muungano.',
    file: null,
    expectedPath: '/downloads/miaka-60-ya-muungano.pdf',
  },
  {
    id: 'res-5',
    title: 'Kumbukumbu za Bunge la Katiba, 1964',
    category: 'records',
    type: 'Kumbukumbu',
    description: 'Nakala za majadiliano ya kihistoria ya kutunga muundo wa Muungano.',
    file: null,
    expectedPath: '/downloads/kumbukumbu-bunge-1964.pdf',
  },
];
