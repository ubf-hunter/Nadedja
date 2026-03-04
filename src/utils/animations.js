// Variantes Framer Motion reutilisables

// Entree par le bas avec fondu
export const fadeSlideUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
  exit: { opacity: 0, y: -30, transition: { duration: 0.3 } },
};

// Entree par la droite
export const fadeSlideRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
  exit: { opacity: 0, x: -30 },
};

// Entree par mise a echelle avec rebond
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.175, 0.885, 0.32, 1.275] },
  },
};

// Fondu simple
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8 },
  },
};

// Apparition decalee pour listes
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

// Shake pour mauvaise reponse
export const shake = {
  x: [0, -10, 10, -10, 10, 0],
  transition: { duration: 0.4 },
};

// Pulse pour bonne reponse
export const pulse = {
  scale: [1, 1.15, 1],
  transition: { duration: 0.3 },
};

// Entree avec blur
export const blurIn = {
  hidden: { opacity: 0, filter: 'blur(10px)', scale: 0.95 },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    scale: 1,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

// Rebond infini (pour les boutons CTA)
export const pulseLoop = {
  scale: [1, 1.05, 1],
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: 'easeInOut',
  },
};
