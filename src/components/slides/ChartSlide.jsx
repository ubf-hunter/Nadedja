import { motion } from 'framer-motion';
import { fadeSlideUp } from '../../utils/animations';
import AnimatedPieChart from '../charts/AnimatedPieChart';
import AnimatedBarChart from '../charts/AnimatedBarChart';
import GradientBackground from '../effects/GradientBackground';

export default function ChartSlide({ chartType, title, data, isActive }) {
  return (
    <div className="slide">
      <GradientBackground variant="purple" />

      <div className="slide-content">
        <motion.h2
          className="slide-title"
          variants={fadeSlideUp}
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          style={{ fontSize: 'clamp(1.3rem, 4vw, 2rem)' }}
        >
          {title}
        </motion.h2>

        {chartType === 'pie' && (
          <AnimatedPieChart data={data} isActive={isActive} />
        )}

        {chartType === 'bar' && (
          <AnimatedBarChart data={data} isActive={isActive} />
        )}
      </div>
    </div>
  );
}
