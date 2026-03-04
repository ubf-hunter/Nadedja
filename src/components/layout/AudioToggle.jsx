import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useSound } from '../../context/SoundContext';

export default function AudioToggle() {
  const { hasStarted } = useApp();
  const { music } = useSound();

  if (!hasStarted) return null;

  return (
    <motion.button
      onClick={music.toggle}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      style={{
        position: 'fixed',
        top: '1rem',
        right: '1rem',
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        background: 'rgba(26, 18, 48, 0.8)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(192, 132, 252, 0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.2rem',
        zIndex: 100,
        cursor: 'pointer',
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label={music.isPlaying ? 'Couper la musique' : 'Jouer la musique'}
    >
      {music.isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
    </motion.button>
  );
}
