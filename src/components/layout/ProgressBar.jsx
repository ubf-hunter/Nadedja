import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';

export default function ProgressBar() {
  const { currentSlide, totalSlides, hasStarted } = useApp();

  if (!hasStarted) return null;

  const progress = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '4px',
        background: 'rgba(255, 255, 255, 0.1)',
        zIndex: 100,
      }}
    >
      <motion.div
        style={{
          height: '100%',
          background: 'linear-gradient(90deg, #ff6b9d, #c084fc)',
          borderRadius: '0 2px 2px 0',
        }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      />
    </div>
  );
}
