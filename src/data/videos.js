export const VIDEO_CATEGORIES = [
  { value: 'all', label: 'Zote' },
  { value: 'documentary', label: 'Nyaraka' },
  { value: 'interview', label: 'Mahojiano' },
  { value: 'archive', label: 'Kumbukumbu' },
  { value: 'educational', label: 'Kielimu' },
];

export const videos = [
  {
    id: 'vid-1',
    title: 'Safari ya Muungano: Miaka 60 na Mustakabali Wake',
    description:
      'Nyaraka inayoeleza safari ya miaka 60 ya Muungano wa Tanganyika na Zanzibar, kutoka chimbuko lake hadi mustakabali wake.',
    category: 'documentary',
    duration: '04:45',
    date: '2024',
    src: '/videos/documentaries/safari-ya-muungano.mp4',
    expectedPath: '/videos/documentaries/safari-ya-muungano.mp4',
    transcriptAvailable: false,
    featured: true,
  },
  {
    id: 'vid-2',
    title: 'Mahojiano: Kumbukumbu za 1964',
    description:
      'Mahojiano na mzee aliyeshuhudia siku ya kutiwa saini kwa Hati ya Muungano.',
    category: 'interview',
    duration: '12:05',
    date: '2023',
    src: null,
    expectedPath: '/videos/interviews/mzee-shuhuda-1964.mp4',
    transcriptAvailable: false,
    featured: false,
  },
  {
    id: 'vid-3',
    title: 'Filamu ya Kumbukumbu: Sherehe za Uhuru',
    description:
      'Picha za kumbukumbu (archival footage) za sherehe za uhuru Dar es Salaam na Zanzibar.',
    category: 'archive',
    duration: '07:40',
    date: '1961/1963',
    src: null,
    expectedPath: '/videos/archive/sherehe-za-uhuru.mp4',
    transcriptAvailable: false,
    featured: false,
  },
  {
    id: 'vid-4',
    title: 'Somo: Muundo wa Kikatiba wa Muungano',
    description:
      'Video fupi ya kielimu inayoeleza jinsi Muungano unavyofanya kazi kikatiba.',
    category: 'educational',
    duration: '09:12',
    date: '2025',
    src: null,
    expectedPath: '/videos/documentaries/muundo-wa-kikatiba.mp4',
    transcriptAvailable: false,
    featured: false,
  },
];
