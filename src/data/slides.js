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
      caption: 'L\'Infirmiere Supreme en mode selfie... elle va "chez son gars" apres',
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
        { name: '"Je vais chez mon gars"', value: 12, color: '#ff6b9d' },
        { name: 'Se plaindre', value: 8, color: '#c084fc' },
        { name: 'Diagnostic medical', value: 8, color: '#60a5fa' },
        { name: '"Marie pas Marie Pascale"', value: 7, color: '#34d399' },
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
      text: 'Mais on ne fait pas que rigoler, Nadege... enfin, si, a 65%. Les 35% restants c\'est toi qui me malmenes.',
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
      caption: 'Le regard quand elle me voit draguer une fille... "Et Marie Pascale alors ?!"',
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
      src: '/media/photos/Nadege&moi.jpg',
      caption: 'L\'Infirmiere Supreme et son patient prefere... celui qu\'elle malmene le plus',
      alt: 'Nadege et Beni ensemble',
    },
  },
  {
    id: 'final',
    type: 'final',
    props: {
      message:
        'Ma chere Nadege, l\'Infirmiere Supreme de mon coeur. Merci pour chaque fou rire, chaque plat d\'eru qui me rend fou, chaque "je vais chez mon gars" qui me fait mourir de rire, et chaque fois ou tu me malmenes comme ton patient numero 1. Meme si tu veux me marier de force avec Marie Pascale et que tu detestes me voir draguer... tu restes ma meilleure amie. Ton frere Beni t\'aime fort. (Et ton gars est toujours imaginaire.)',
    },
  },
];
