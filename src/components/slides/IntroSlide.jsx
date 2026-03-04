import { motion } from 'framer-motion';
import { Heart, ChevronDown, Play } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useSound } from '../../context/SoundContext';
import { blurIn, fadeSlideUp, pulseLoop } from '../../utils/animations';
import GradientBackground from '../effects/GradientBackground';
import FloatingHearts from '../effects/FloatingHearts';

export default function IntroSlide({ title, subtitle, cta }) {
  const { start, hasStarted } = useApp();
  const { sfx, music } = useSound();

  const handleStart = () => {
    sfx.playStart();
    music.play();
    start();
  };

  return (
    <div className="slide">
      <GradientBackground variant="purple" />
      <FloatingHearts count={10} />

      <div className="slide-content">
        <motion.div
          variants={blurIn}
          initial="hidden"
          animate="visible"
        >
          <Heart size={64} color="#c084fc" fill="#c084fc" strokeWidth={1.5} />
        </motion.div>

        <motion.h1
          className="slide-title"
          variants={blurIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
          style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)' }}
        >
          {title}
        </motion.h1>

        <motion.p
          className="slide-subtitle"
          variants={fadeSlideUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5 }}
          style={{
            color: 'var(--text-secondary)',
            fontSize: 'clamp(1rem, 3vw, 1.4rem)',
            fontWeight: 300,
          }}
        >
          Pour toi, Nadege
        </motion.p>

        <motion.p
          className="slide-subtitle"
          variants={fadeSlideUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
          style={{
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            background: 'linear-gradient(135deg, #fbbf24, #f5576c)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 700,
          }}
        >
          {subtitle}
        </motion.p>

        {!hasStarted && (
          <motion.button
            className="btn-primary"
            onClick={handleStart}
            variants={fadeSlideUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <motion.span animate={pulseLoop} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Play size={20} fill="white" />
              {cta}
            </motion.span>
          </motion.button>
        )}

        {!hasStarted && (
          <motion.div
            className="nav-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <ChevronDown size={24} color="var(--text-muted)" />
            <span>Swipe ou scroll pour naviguer</span>
          </motion.div>
        )}
      </div>
    </div>
  );
}
