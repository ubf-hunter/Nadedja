import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { scaleIn, fadeSlideUp } from '../../utils/animations';
import GradientBackground from '../effects/GradientBackground';

export default function PhotoSlide({ src, caption, alt, isActive }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="slide">
      <GradientBackground variant="default" />

      <div className="slide-content">
        <motion.div
          className="photo-frame"
          variants={scaleIn}
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
        >
          {imageError ? (
            <div
              style={{
                width: '100%',
                aspectRatio: '4/3',
                background: 'var(--gradient-soft)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem',
                borderRadius: 'var(--radius-lg)',
              }}
            >
              <Camera size={48} color="white" strokeWidth={1.5} />
              <span style={{ color: 'white', fontSize: '0.9rem', opacity: 0.8 }}>
                Ajoute ta photo ici
              </span>
              <span style={{ color: 'white', fontSize: '0.7rem', opacity: 0.5 }}>
                {src}
              </span>
            </div>
          ) : (
            <img
              src={src}
              alt={alt}
              loading="lazy"
              onError={() => setImageError(true)}
              style={{
                animation: isActive ? 'kenBurns 8s ease-in-out infinite alternate' : 'none',
              }}
            />
          )}
        </motion.div>

        {caption && (
          <motion.p
            className="photo-caption"
            variants={fadeSlideUp}
            initial="hidden"
            animate={isActive ? 'visible' : 'hidden'}
            transition={{ delay: 0.3 }}
          >
            {caption}
          </motion.p>
        )}
      </div>

      <style>{`
        @keyframes kenBurns {
          0% { transform: scale(1); }
          100% { transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
}
