import { useEffect, useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { fadeSlideUp } from '../../utils/animations';
import MemoryGame from '../games/MemoryGame';
import ConfettiEffect from '../effects/ConfettiEffect';
import GradientBackground from '../effects/GradientBackground';

export default function MemorySlide({ isActive, goToNext }) {
  const { blockSlide, updateGame } = useApp();
  const [fireConfetti, setFireConfetti] = useState(false);

  useEffect(() => {
    if (isActive) {
      blockSlide(true);
    }
  }, [isActive, blockSlide]);

  const handleComplete = useCallback(
    (pairs, moves) => {
      updateGame('memory', { moves, completed: true });
      setFireConfetti(true);
    },
    [updateGame]
  );

  const handleContinue = useCallback(() => {
    blockSlide(false);
    setTimeout(() => goToNext(), 100);
  }, [blockSlide, goToNext]);

  return (
    <div className="slide">
      <GradientBackground variant="default" />
      <ConfettiEffect fire={fireConfetti} />

      <div className="slide-content">
        <motion.h2
          variants={fadeSlideUp}
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          style={{
            fontSize: 'clamp(1.3rem, 4vw, 1.8rem)',
            fontFamily: 'var(--font-heading)',
            background: 'var(--gradient-warm)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: 'var(--gap-sm)',
          }}
        >
          Memory des souvenirs
        </motion.h2>

        {isActive && (
          <MemoryGame
            isActive={isActive}
            onComplete={handleComplete}
            onContinue={handleContinue}
          />
        )}
      </div>
    </div>
  );
}
