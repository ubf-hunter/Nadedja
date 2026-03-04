import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, CircleCheck, CircleX } from 'lucide-react';
import { fadeSlideUp, scaleIn } from '../../utils/animations';
import { anecdotes } from '../../data/trueFalse';
import { useSound } from '../../context/SoundContext';
import GameResult from './GameResult';

export default function TrueFalseGame({ isActive, onComplete, onContinue }) {
  const { sfx } = useSound();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(null); // null, true, false
  const [gameFinished, setGameFinished] = useState(false);

  const anecdote = anecdotes[currentIndex];

  const handleAnswer = useCallback(
    (answer) => {
      if (answered !== null) return;
      setAnswered(answer);

      const isCorrect = answer === anecdote.isTrue;
      if (isCorrect) {
        sfx.playCorrect();
        setScore((s) => s + 1);
      } else {
        sfx.playWrong();
      }

      setTimeout(() => {
        if (currentIndex < anecdotes.length - 1) {
          setCurrentIndex((i) => i + 1);
          setAnswered(null);
        } else {
          const finalScore = isCorrect ? score + 1 : score;
          onComplete(finalScore, anecdotes.length);
          setGameFinished(true);
        }
      }, 1500);
    },
    [answered, anecdote, currentIndex, score, onComplete, sfx]
  );

  if (gameFinished) {
    return (
      <GameResult
        score={score}
        total={anecdotes.length}
        onContinue={onContinue}
        gameType="trueFalse"
      />
    );
  }

  return (
    <div style={{ width: '100%', maxWidth: '500px' }}>
      {/* Progress */}
      <motion.div
        variants={fadeSlideUp}
        initial="hidden"
        animate="visible"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: 'var(--gap-lg)',
          fontSize: 'var(--small-size)',
          color: 'var(--text-muted)',
        }}
      >
        <span>
          {currentIndex + 1}/{anecdotes.length}
        </span>
        <span className="score-display" style={{ padding: '0.2rem 0.8rem', fontSize: '0.85rem' }}>
          Score: {score}
        </span>
      </motion.div>

      {/* Anecdote */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--gap-lg)',
          }}
        >
          <motion.div
            style={{
              padding: 'var(--gap-lg)',
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)',
              width: '100%',
            }}
          >
            <p
              style={{
                fontSize: 'clamp(1.1rem, 3vw, 1.4rem)',
                fontWeight: 500,
                lineHeight: 1.6,
                textAlign: 'center',
              }}
            >
              "{anecdote.statement}"
            </p>
          </motion.div>

          {/* Boutons Vrai / Faux */}
          <div className="tf-buttons">
            <motion.button
              className="tf-btn true-btn"
              onClick={() => handleAnswer(true)}
              disabled={answered !== null}
              whileHover={answered === null ? { scale: 1.05 } : {}}
              whileTap={answered === null ? { scale: 0.95 } : {}}
              animate={
                answered !== null
                  ? {
                      opacity: anecdote.isTrue ? 1 : 0.4,
                      scale: anecdote.isTrue ? 1.05 : 0.95,
                    }
                  : {}
              }
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
              <Check size={20} /> VRAI
            </motion.button>

            <motion.button
              className="tf-btn false-btn"
              onClick={() => handleAnswer(false)}
              disabled={answered !== null}
              whileHover={answered === null ? { scale: 1.05 } : {}}
              whileTap={answered === null ? { scale: 0.95 } : {}}
              animate={
                answered !== null
                  ? {
                      opacity: !anecdote.isTrue ? 1 : 0.4,
                      scale: !anecdote.isTrue ? 1.05 : 0.95,
                    }
                  : {}
              }
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
              <X size={20} /> FAUX
            </motion.button>
          </div>

          {/* Feedback */}
          <AnimatePresence>
            {answered !== null && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--gap-sm)',
                }}
              >
                <span>
                  {answered === anecdote.isTrue
                    ? <CircleCheck size={32} color="var(--accent-green)" />
                    : <CircleX size={32} color="var(--accent-red)" />}
                </span>
                <p
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: 'var(--small-size)',
                    fontStyle: 'italic',
                  }}
                >
                  {anecdote.detail}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
