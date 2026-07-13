export const learningPaths = [
  {
    id: 'path-anayeanza',
    title: 'Anayeanza',
    titleEn: 'Beginner Path',
    description: 'Njia bora ya kuanzia kwa yeyote mpya kwenye historia ya Muungano.',
    steps: [
      { label: 'Soma Utangulizi', path: '/jifunze' },
      { label: 'Chunguza Ratiba ya Wakati', path: '/ratiba' },
      { label: 'Fanya Jaribio la Misingi', path: '/jaribio/quiz-msingi' },
    ],
  },
  {
    id: 'path-mtaalamu',
    title: 'Mtaalamu wa Muundo',
    titleEn: 'Structure Specialist',
    description: 'Kwa wale wanaotaka kuelewa kwa kina muundo wa kiutawala wa Muungano.',
    steps: [
      { label: 'Jifunze Muundo wa Kikatiba', path: '/jifunze' },
      { label: 'Chunguza Taasisi za Muungano', path: '/taasisi' },
      { label: 'Fanya Jaribio la Taasisi', path: '/jaribio/quiz-taasisi' },
    ],
  },
  {
    id: 'path-mgunduzi',
    title: 'Mgunduzi wa Kumbukumbu',
    titleEn: 'Archive Explorer',
    description: 'Njia ya kuchunguza kumbukumbu za picha, video na ramani.',
    steps: [
      { label: 'Tazama Ghala la Picha', path: '/picha' },
      { label: 'Angalia Maktaba ya Video', path: '/video' },
      { label: 'Chunguza Ramani Shirikishi', path: '/ramani' },
      { label: 'Fanya Jaribio la Tarehe', path: '/jaribio/quiz-tarehe' },
    ],
  },
];
