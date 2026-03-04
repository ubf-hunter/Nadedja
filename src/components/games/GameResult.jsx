import { motion } from 'framer-motion';
import { Trophy, Star, ThumbsUp, RefreshCw, ArrowRight } from 'lucide-react';
import { createElement } from 'react';
import { scaleIn, fadeSlideUp } from '../../utils/animations';

function getResultMessage(score, total) {
  const ratio = score / total;
  if (ratio === 1) return { icon: createElement(Trophy, { size: 56, color: '#fbbf24', strokeWidth: 1.5 }), text: 'Score parfait ! Tu connais Beni par coeur, Nadege !' };
  if (ratio >= 0.75) return { icon: createElement(Star, { size: 56, color: '#fbbf24', fill: '#fbbf24', strokeWidth: 1.5 }), text: 'Excellent ! Tu connais vraiment bien Beni !' };
  if (ratio >= 0.5) return { icon: createElement(ThumbsUp, { size: 56, color: '#34d399', strokeWidth: 1.5 }), text: 'Pas mal Nadege ! On a encore des choses a decouvrir !' };
  return { icon: createElement(RefreshCw, { size: 56, color: '#c084fc', strokeWidth: 1.5 }), text: 'Hmm... il va falloir passer plus de temps ensemble !' };
}

export default function GameResult({ score, total, onContinue, gameType = 'quiz' }) {
  const result = getResultMessage(score, total);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--gap-lg)',
        padding: 'var(--gap-lg)',
      }}
    >
      <motion.div variants={scaleIn} initial="hidden" animate="visible">
        {result.icon}
      </motion.div>

      <motion.div
        className="score-display"
        variants={scaleIn}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.2 }}
        style={{ fontSize: '1.5rem', padding: '0.8rem 2rem' }}
      >
        <span style={{ color: 'var(--accent-gold)' }}>{score}</span>
        <span style={{ color: 'var(--text-muted)' }}>/</span>
        <span>{total}</span>
      </motion.div>

      <motion.p
        variants={fadeSlideUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.4 }}
        style={{
          color: 'var(--text-secondary)',
          fontSize: 'var(--body-size)',
          textAlign: 'center',
          maxWidth: '300px',
        }}
      >
        {result.text}
      </motion.p>

      <motion.button
        className="btn-primary"
        onClick={onContinue}
        variants={fadeSlideUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
      >
        Continuer <ArrowRight size={18} />
      </motion.button>
    </motion.div>
  );
}
