import { Laugh, ShieldCheck, HeartHandshake } from 'lucide-react';
import { createElement } from 'react';

// Statistiques droles et touchantes - Beni & l'Infirmiere Supreme

export const stats = [
  {
    id: 'laughs',
    icon: createElement(Laugh, { size: 56, strokeWidth: 1.5 }),
    number: 65,
    label: '% de nos conversations qui finissent en fou rire',
    suffix: '%',
  },
  {
    id: 'saved',
    icon: createElement(ShieldCheck, { size: 56, strokeWidth: 1.5 }),
    number: null,
    label: 'Diagnostics de l\'Infirmiere Supreme sur son frere',
    suffix: '',
    isInfinity: true,
  },
  {
    id: 'years',
    icon: createElement(HeartHandshake, { size: 56, strokeWidth: 1.5 }),
    number: 20,
    label: 'Annees de complicite entre nous',
    suffix: ' ans',
  },
];
