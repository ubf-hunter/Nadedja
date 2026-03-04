import { motion } from 'framer-motion';
import { scaleIn, fadeSlideUp } from '../../utils/animations';
import { stats } from '../../data/stats';
import CountUpNumber from '../charts/CountUpNumber';
import GradientBackground from '../effects/GradientBackground';

export default function StatSlide({ statId, isActive }) {
  const stat = stats.find((s) => s.id === statId);
  if (!stat) return null;

  return (
    <div className="slide">
      <GradientBackground variant="warm" />

      <div className="slide-content">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          style={{ color: 'var(--accent-pink)' }}
        >
          {stat.icon}
        </motion.div>

        <motion.div
          className="stat-number"
          variants={scaleIn}
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          transition={{ delay: 0.2 }}
        >
          {stat.isInfinity ? (
            <span style={{ fontSize: '1.2em' }}>&#8734;</span>
          ) : (
            <CountUpNumber
              end={stat.number}
              suffix={stat.suffix}
              isActive={isActive}
            />
          )}
        </motion.div>

        <motion.p
          className="stat-label"
          variants={fadeSlideUp}
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          transition={{ delay: 0.5 }}
        >
          {stat.label}
        </motion.p>
      </div>
    </div>
  );
}
