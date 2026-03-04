import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeSlideUp, staggerContainer, shake, pulse } from '../../utils/animations';
import { quizQuestions } from '../../data/quiz';
import { useSound } from '../../context/SoundContext';
import GameResult from './GameResult';

export default function QuizGame({ isActive, onComplete, onContinue }) {
  const { sfx } = useSound();
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);

  const question = quizQuestions[currentQ];

  const handleAnswer = useCallback(
    (index) => {
      if (selected !== null) return; // Empecher double clic
      setSelected(index);

      const isCorrect = index === question.correctIndex;
      if (isCorrect) {
        sfx.playCorrect();
        setScore((s) => s + 1);
      } else {
        sfx.playWrong();
      }

      // Attendre pour le feedback puis passer a la question suivante
      setTimeout(() => {
        if (currentQ < quizQuestions.length - 1) {
          setCurrentQ((q) => q + 1);
          setSelected(null);
        } else {
          const finalScore = isCorrect ? score + 1 : score;
          onComplete(finalScore, quizQuestions.length);
          setGameFinished(true);
        }
      }, 1200);
    },
    [selected, question, currentQ, score, onComplete, sfx]
  );

  if (gameFinished) {
    return (
      <GameResult
        score={score}
        total={quizQuestions.length}
        onContinue={onContinue}
        gameType="quiz"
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
          marginBottom: 'var(--gap-md)',
          fontSize: 'var(--small-size)',
          color: 'var(--text-muted)',
        }}
      >
        <span>
          Question {currentQ + 1}/{quizQuestions.length}
        </span>
        <span className="score-display" style={{ padding: '0.2rem 0.8rem', fontSize: '0.85rem' }}>
          Score: {score}
        </span>
      </motion.div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.3 }}
        >
          <h3
            style={{
              fontSize: 'clamp(1.2rem, 3.5vw, 1.6rem)',
              fontFamily: 'var(--font-heading)',
              marginBottom: 'var(--gap-lg)',
              color: 'var(--text-primary)',
            }}
          >
            {question.question}
          </h3>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap-sm)' }}
          >
            {question.options.map((option, index) => {
              let className = 'option-btn';
              if (selected !== null) {
                if (index === question.correctIndex) className += ' correct';
                else if (index === selected) className += ' incorrect';
              }

              return (
                <motion.button
                  key={index}
                  className={className}
                  onClick={() => handleAnswer(index)}
                  variants={fadeSlideUp}
                  animate={
                    selected === index && index !== question.correctIndex
                      ? shake
                      : selected === index && index === question.correctIndex
                      ? pulse
                      : {}
                  }
                  whileHover={selected === null ? { scale: 1.02 } : {}}
                  whileTap={selected === null ? { scale: 0.98 } : {}}
                  disabled={selected !== null}
                  style={{
                    opacity: selected !== null && index !== selected && index !== question.correctIndex ? 0.5 : 1,
                  }}
                >
                  <span style={{ marginRight: '0.8rem', color: 'var(--accent-purple)' }}>
                    {String.fromCharCode(65 + index)}.
                  </span>
                  {option}
                </motion.button>
              );
            })}
          </motion.div>

          {/* Fun fact apres reponse */}
          <AnimatePresence>
            {selected !== null && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{
                  marginTop: 'var(--gap-md)',
                  fontSize: 'var(--small-size)',
                  color: 'var(--text-muted)',
                  fontStyle: 'italic',
                }}
              >
                {question.funFact}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
