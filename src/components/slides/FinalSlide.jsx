import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Brain, Puzzle, CircleCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useSound } from '../../context/SoundContext';
import { blurIn, fadeSlideUp, scaleIn } from '../../utils/animations';
import ConfettiEffect from '../effects/ConfettiEffect';
import FloatingHearts from '../effects/FloatingHearts';
import GradientBackground from '../effects/GradientBackground';

export default function FinalSlide({ message, isActive }) {
  const { games, complete } = useApp();
  const { sfx } = useSound();
  const [fireConfetti, setFireConfetti] = useState(false);

  useEffect(() => {
    if (isActive) {
      complete();
      sfx.playVictory();
      // Lancer les confettis avec un delai
      const timer = setTimeout(() => setFireConfetti(true), 800);
      return () => clearTimeout(timer);
    }
  }, [isActive, complete, sfx]);

  return (
    <div className="slide">
      <GradientBackground variant="warm" />
      <FloatingHearts count={20} />
      <ConfettiEffect fire={fireConfetti} />

      <div className="slide-content">
        <motion.div
          className="final-heart"
          variants={scaleIn}
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
        >
          <Heart size={72} color="#c084fc" fill="#c084fc" strokeWidth={1.5} />
        </motion.div>

        <motion.p
          className="final-message"
          variants={blurIn}
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          transition={{ delay: 0.3, duration: 1 }}
        >
          {message}
        </motion.p>

        {/* Recap des scores */}
        <motion.div
          className="score-recap"
          variants={fadeSlideUp}
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          transition={{ delay: 1 }}
        >
          {games.quiz.completed && (
            <div className="score-recap-item">
              <span className="score-recap-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Brain size={16} color="var(--accent-purple)" /> Quiz
              </span>
              <span className="score-recap-value">
                {games.quiz.score}/{games.quiz.total}
              </span>
            </div>
          )}

          {games.memory.completed && (
            <div className="score-recap-item">
              <span className="score-recap-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Puzzle size={16} color="var(--accent-purple)" /> Memory
              </span>
              <span className="score-recap-value">{games.memory.moves} coups</span>
            </div>
          )}

          {games.trueFalse.completed && (
            <div className="score-recap-item">
              <span className="score-recap-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <CircleCheck size={16} color="var(--accent-purple)" /> Vrai ou Faux
              </span>
              <span className="score-recap-value">
                {games.trueFalse.score}/{games.trueFalse.total}
              </span>
            </div>
          )}
        </motion.div>

        <motion.p
          variants={fadeSlideUp}
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          transition={{ delay: 1.5 }}
          style={{
            color: 'var(--text-muted)',
            fontSize: 'var(--small-size)',
            marginTop: 'var(--gap-md)',
          }}
        >
          Fait avec amour par Beni, juste pour toi Nadege
        </motion.p>
      </div>
    </div>
  );
}
