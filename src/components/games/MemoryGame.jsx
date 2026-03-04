import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, scaleIn, fadeSlideUp } from '../../utils/animations';
import { generateDeck } from '../../data/memory';
import { useSound } from '../../context/SoundContext';
import GameResult from './GameResult';

export default function MemoryGame({ isActive, onComplete, onContinue }) {
  const { sfx } = useSound();
  const [cards, setCards] = useState(() => generateDeck());
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  const totalPairs = 6;

  const handleFlip = useCallback(
    (index) => {
      if (isChecking) return;
      if (flipped.includes(index)) return;
      if (matched.includes(cards[index].id)) return;
      if (flipped.length === 2) return;

      sfx.playFlip();
      const newFlipped = [...flipped, index];
      setFlipped(newFlipped);

      if (newFlipped.length === 2) {
        setMoves((m) => m + 1);
        setIsChecking(true);

        const [first, second] = newFlipped;
        if (cards[first].id === cards[second].id) {
          // Paire trouvee !
          sfx.playMatch();
          setTimeout(() => {
            setMatched((m) => [...m, cards[first].id]);
            setFlipped([]);
            setIsChecking(false);
          }, 500);
        } else {
          // Pas de match
          sfx.playWrong();
          setTimeout(() => {
            setFlipped([]);
            setIsChecking(false);
          }, 1000);
        }
      }
    },
    [flipped, matched, cards, isChecking, sfx]
  );

  // Verifier si le jeu est termine
  useEffect(() => {
    if (matched.length === totalPairs && !gameFinished) {
      setTimeout(() => {
        onComplete(totalPairs, moves);
        setGameFinished(true);
      }, 600);
    }
  }, [matched, totalPairs, gameFinished, onComplete, moves]);

  if (gameFinished) {
    // Pour le memory, on affiche le nombre de coups
    const maxMoves = totalPairs * 3;
    const score = Math.max(0, maxMoves - moves);
    return (
      <GameResult
        score={matched.length}
        total={totalPairs}
        onContinue={onContinue}
        gameType="memory"
      />
    );
  }

  return (
    <div style={{ width: '100%', maxWidth: '400px' }}>
      {/* Header */}
      <motion.div
        variants={fadeSlideUp}
        initial="hidden"
        animate="visible"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: 'var(--gap-md)',
          fontSize: 'var(--small-size)',
        }}
      >
        <span className="score-display" style={{ padding: '0.2rem 0.8rem', fontSize: '0.85rem' }}>
          Coups: {moves}
        </span>
        <span className="score-display" style={{ padding: '0.2rem 0.8rem', fontSize: '0.85rem' }}>
          Paires: {matched.length}/{totalPairs}
        </span>
      </motion.div>

      {/* Grille */}
      <motion.div
        className="game-grid"
        style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(index);
          const isMatched = matched.includes(card.id);

          return (
            <motion.div
              key={card.uid}
              className={`memory-card ${isFlipped || isMatched ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}
              variants={scaleIn}
              onClick={() => handleFlip(index)}
              whileHover={!isFlipped && !isMatched ? { scale: 1.05 } : {}}
              whileTap={!isFlipped && !isMatched ? { scale: 0.95 } : {}}
            >
              <div className="memory-card-inner">
                <div className="memory-card-front">?</div>
                <div className="memory-card-back">{card.emoji}</div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
