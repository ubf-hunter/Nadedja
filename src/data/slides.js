// Configuration de la sequence de slides - Beni & Nadege (l'Infirmiere Supreme)

export const slidesConfig = [
  {
    id: 'intro',
    type: 'intro',
    props: {
      title: 'Sister Rewind',
      subtitle: '2026',
      cta: 'Demarrer',
    },
  },
  {
    id: 'stat-1',
    type: 'stat',
    props: {
      statId: 'laughs',
    },
  },
  {
    id: 'photo-1',
    type: 'photo',
    props: {
      src: '/media/photos/photo-01.jpg',
      caption: 'L\'Infirmiere Supreme en mode selfie',
      alt: 'Nadege - selfie peace sign',
    },
  },
  {
    id: 'chart-pie',
    type: 'chart',
    props: {
      chartType: 'pie',
      title: 'Nos conversations Beni & Nadege',
      data: [
        { name: 'Fou rire', value: 65, color: '#fbbf24' },
        { name: 'Potins', value: 15, color: '#ff6b9d' },
        { name: 'Se plaindre', value: 10, color: '#c084fc' },
        { name: 'Trucs serieux', value: 5, color: '#34d399' },
        { name: 'Diagnostic medical', value: 5, color: '#60a5fa' },
      ],
    },
  },
  {
    id: 'quiz',
    type: 'quiz',
    props: {},
  },
  {
    id: 'transition-1',
    type: 'transition',
    props: {
      text: 'Mais on ne fait pas que rigoler, Nadege... enfin, si, a 65%',
      icon: 'messageHeart',
    },
  },
  {
    id: 'stat-2',
    type: 'stat',
    props: {
      statId: 'saved',
    },
  },
  {
    id: 'photo-2',
    type: 'photo',
    props: {
      src: '/media/photos/photo-02.jpg',
      caption: 'Ce sourire qui guerit mieux que tous ses medicaments',
      alt: 'Nadege - sourire radieux',
    },
  },
  {
    id: 'chart-bar',
    type: 'chart',
    props: {
      chartType: 'bar',
      title: 'Niveau de patience',
      data: [
        { name: 'Nadege', value: 95, color: '#ff6b9d' },
        { name: 'Beni', value: 30, color: '#c084fc' },
      ],
    },
  },
  {
    id: 'memory',
    type: 'memory',
    props: {},
  },
  {
    id: 'photo-3',
    type: 'photo',
    props: {
      src: '/media/photos/photo-03.jpg',
      caption: 'Le regard de l\'Infirmiere Supreme quand je refuse de manger mes legumes',
      alt: 'Nadege - regard serieux',
    },
  },
  {
    id: 'stat-3',
    type: 'stat',
    props: {
      statId: 'years',
    },
  },
  {
    id: 'trueFalse',
    type: 'trueFalse',
    props: {},
  },
  {
    id: 'photo-4',
    type: 'photo',
    props: {
      src: '/media/photos/photo-04.jpg',
      caption: 'Cette energie, meme un sudoku niveau expert ne peut pas l\'arreter',
      alt: 'Nadege - pleine de joie',
    },
  },
  {
    id: 'photo-5',
    type: 'photo',
    props: {
      src: '/media/photos/photo-05.jpg',
      caption: 'L\'Infirmiere Supreme et son patient prefere',
      alt: 'Nadege et Beni - moment complice',
    },
  },
  {
    id: 'final',
    type: 'final',
    props: {
      message:
        'Ma chere Nadege, l\'Infirmiere Supreme de mon coeur. Merci pour chaque fou rire, chaque plat d\'eru qui me rend fou, chaque partie de sudoku ou tu me bats (oui oui), et chaque moment ou tu as ete la pour moi. Tu es bien plus qu\'une soeur, tu es ma meilleure amie. Ton frere Beni t\'aime fort.',
    },
  },
];
