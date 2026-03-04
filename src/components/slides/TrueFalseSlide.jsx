import { useEffect, useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { fadeSlideUp } from '../../utils/animations';
import TrueFalseGame from '../games/TrueFalseGame';
import ConfettiEffect from '../effects/ConfettiEffect';
import GradientBackground from '../effects/GradientBackground';

export default function TrueFalseSlide({ isActive, goToNext }) {
  const { blockSlide, updateGame } = useApp();
  const [fireConfetti, setFireConfetti] = useState(false);

  useEffect(() => {
    if (isActive) {
      blockSlide(true);
    }
  }, [isActive, blockSlide]);

  const handleComplete = useCallback(
    (score, total) => {
      updateGame('trueFalse', { score, total, completed: true });
      if (score === total) {
        setFireConfetti(true);
      }
    },
    [updateGame]
  );

  const handleContinue = useCallback(() => {
    blockSlide(false);
    setTimeout(() => goToNext(), 100);
  }, [blockSlide, goToNext]);

  return (
    <div className="slide">
      <GradientBackground variant="warm" />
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
            marginBottom: 'var(--gap-md)',
          }}
        >
          Vrai ou Faux ?
        </motion.h2>

        {isActive && (
          <TrueFalseGame
            isActive={isActive}
            onComplete={handleComplete}
            onContinue={handleContinue}
          />
        )}
      </div>
    </div>
  );
}
