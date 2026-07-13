export const QUIZ_CATEGORIES = [
  { value: 'historia', label: 'Historia' },
  { value: 'taasisi', label: 'Taasisi za Muungano' },
  { value: 'serikali', label: 'Serikali' },
  { value: 'tarehe', label: 'Tarehe Muhimu' },
  { value: 'utamaduni', label: 'Utamaduni' },
  { value: 'faida', label: 'Faida' },
  { value: 'changamoto', label: 'Changamoto' },
];

export const DIFFICULTIES = [
  { value: 'easy', label: 'Rahisi', xp: 5 },
  { value: 'medium', label: 'Wastani', xp: 10 },
  { value: 'hard', label: 'Ngumu', xp: 15 },
  { value: 'expert', label: 'Mtaalamu', xp: 25 },
];

/**
 * Question `type` values: 'multiple-choice' | 'true-false' | 'image' |
 * 'timeline' | 'match'. Each type is rendered by a matching component in
 * src/components/quiz/. `timePerQuestion` is in seconds.
 */
export const quizzes = [
  {
    id: 'quiz-msingi',
    title: 'Misingi ya Muungano',
    description: 'Jaribio la kuanzia kuhusu historia ya msingi ya Muungano.',
    category: 'historia',
    difficulty: 'easy',
    timePerQuestion: 30,
    passPercentage: 60,
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        prompt: 'Muungano wa Tanganyika na Zanzibar ulizinduliwa mwaka gani?',
        options: ['1961', '1963', '1964', '1977'],
        correctIndex: 2,
        hint: 'Miezi mitatu baada ya Mapinduzi ya Zanzibar.',
      },
      {
        id: 'q2',
        type: 'true-false',
        prompt: 'Julius Nyerere alikuwa Rais wa kwanza wa Jamhuri ya Muungano.',
        correctAnswer: true,
        hint: 'Alikuwa Rais wa Tanganyika kabla ya Muungano.',
      },
      {
        id: 'q3',
        type: 'multiple-choice',
        prompt: 'Jina "Tanzania" liliundwa kwa kuchanganya maneno gani mawili?',
        options: [
          'Tanganyika na Zambia',
          'Tanganyika na Zanzibar',
          'Tabora na Zanzibar',
          'Tanga na Zanzibar',
        ],
        correctIndex: 1,
        hint: 'Fikiria majina ya nchi mbili zilizoungana.',
      },
      {
        id: 'q4',
        type: 'timeline',
        prompt: 'Ni tukio lipi lililotokea KWANZA?',
        options: [
          'Uhuru wa Tanganyika',
          'Mapinduzi ya Zanzibar',
          'Kutiwa Saini kwa Hati ya Muungano',
        ],
        correctIndex: 0,
        hint: 'Tanganyika ilipata uhuru miaka kadhaa kabla ya matukio mengine.',
      },
    ],
  },
  {
    id: 'quiz-taasisi',
    title: 'Taasisi za Muungano',
    description: 'Pima uelewa wako kuhusu muundo wa kiutawala wa Muungano.',
    category: 'taasisi',
    difficulty: 'medium',
    timePerQuestion: 25,
    passPercentage: 70,
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        prompt: 'Chombo gani hutunga sheria za kitaifa na za Muungano?',
        options: [
          'Bunge la Jamhuri ya Muungano',
          'Baraza la Wawakilishi',
          'Mahakama Kuu',
          'Ikulu',
        ],
        correctIndex: 0,
        hint: 'Chombo hiki kina wabunge kutoka pande zote mbili.',
      },
      {
        id: 'q2',
        type: 'true-false',
        prompt: 'Zanzibar ina Baraza lake la Wawakilishi kwa mambo yasiyo ya Muungano.',
        correctAnswer: true,
        hint: 'Zanzibar inajitegemea kwa mambo mengi yasiyo ya Muungano.',
      },
      {
        id: 'q3',
        type: 'match',
        prompt: 'Oanisha taasisi na jukumu lake kuu.',
        pairs: [
          { left: 'Bunge la Muungano', right: 'Kutunga sheria za kitaifa' },
          { left: 'Mahakama ya Muungano', right: 'Kutoa haki na kufafanua Katiba' },
          {
            left: 'Rais wa Zanzibar',
            right: 'Kuongoza Serikali ya Mapinduzi ya Zanzibar',
          },
        ],
        hint: 'Fikiria jukumu kuu la kila taasisi lilivyoelezwa kwenye ukurasa wa Taasisi.',
      },
    ],
  },
  {
    id: 'quiz-tarehe',
    title: 'Tarehe Muhimu',
    description: 'Jaribio gumu zaidi la tarehe na matukio mahususi.',
    category: 'tarehe',
    difficulty: 'hard',
    timePerQuestion: 20,
    passPercentage: 75,
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        prompt: 'Mapinduzi ya Zanzibar yalitokea tarehe ngapi?',
        options: [
          '12 Januari 1964',
          '26 Aprili 1964',
          '9 Desemba 1961',
          '10 Desemba 1963',
        ],
        correctIndex: 0,
        hint: 'Yalitokea takribani miezi mitatu kabla ya Muungano.',
      },
      {
        id: 'q2',
        type: 'multiple-choice',
        prompt: 'CCM iliundwa mwaka gani kutoka muungano wa TANU na ASP?',
        options: ['1964', '1971', '1977', '1985'],
        correctIndex: 2,
        hint: 'Zaidi ya muongo mmoja baada ya Muungano.',
      },
      {
        id: 'q3',
        type: 'image',
        prompt: 'Picha hii inawakilisha tukio gani la kihistoria?',
        image: '/images/timeline/hero-union2-1964.jpg',
        imageAlt: 'Kutiwa saini kwa Hati ya Muungano',
        options: [
          'Uhuru wa Tanganyika',
          'Kutiwa Saini kwa Hati ya Muungano',
          'Uchaguzi Mkuu wa 2020',
        ],
        correctIndex: 1,
        hint: 'Tukio hili lilifanyika Aprili 1964.',
      },
    ],
  },
];
