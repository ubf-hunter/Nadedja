import { motion } from 'framer-motion';
import { MessageCircleHeart } from 'lucide-react';
import { blurIn, scaleIn } from '../../utils/animations';
import GradientBackground from '../effects/GradientBackground';

export default function TransitionSlide({ text, icon, isActive }) {
  return (
    <div className="slide">
      <GradientBackground variant="warm" />

      <div className="slide-content">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          style={{ color: 'var(--accent-purple)' }}
        >
          <MessageCircleHeart size={56} strokeWidth={1.5} />
        </motion.div>

        <motion.h2
          variants={blurIn}
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          transition={{ delay: 0.3 }}
          style={{
            fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
            fontFamily: 'var(--font-heading)',
            fontWeight: 700,
            color: 'var(--text-primary)',
            lineHeight: 1.4,
          }}
        >
          {text}
        </motion.h2>
      </div>
    </div>
  );
}
