// Paires pour le jeu Memory - Beni & l'Infirmiere Supreme
// Chaque paire represente un souvenir ou un inside joke

export const memoryPairs = [
  { id: 1, emoji: '🩺', label: 'Infirmiere Supreme' },
  { id: 2, emoji: '👻', label: 'Le gars imaginaire' },
  { id: 3, emoji: '💍', label: 'Marie Pascale' },
  { id: 4, emoji: '🍲', label: 'Eru de Nadege' },
  { id: 5, emoji: '😂', label: 'Fous rires 65%' },
  { id: 6, emoji: '🙄', label: 'Beni qui drague' },
  { id: 7, emoji: '🍪', label: 'Biscuit Duo' },
  { id: 8, emoji: '♟️', label: 'Echecs de Beni' },
];

// Fonction pour generer le deck de cartes melangees
export function generateDeck(pairs = memoryPairs) {
  const cards = [];
  pairs.forEach((pair) => {
    cards.push({ ...pair, uid: `${pair.id}-a` });
    cards.push({ ...pair, uid: `${pair.id}-b` });
  });
  // Melange Fisher-Yates
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}
