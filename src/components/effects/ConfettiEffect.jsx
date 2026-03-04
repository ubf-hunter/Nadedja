import { useEffect, useRef, useCallback } from 'react';
import ReactCanvasConfetti from 'react-canvas-confetti';

const canvasStyles = {
  position: 'fixed',
  pointerEvents: 'none',
  width: '100%',
  height: '100%',
  top: 0,
  left: 0,
  zIndex: 1000,
};

export default function ConfettiEffect({ fire = false }) {
  const refAnimationInstance = useRef(null);

  const getInstance = useCallback((instance) => {
    refAnimationInstance.current = instance;
  }, []);

  const makeShot = useCallback((particleRatio, opts) => {
    refAnimationInstance.current &&
      refAnimationInstance.current({
        ...opts,
        origin: { y: 0.7 },
        particleCount: Math.floor(200 * particleRatio),
        colors: ['#ff6b9d', '#c084fc', '#fbbf24', '#34d399', '#f093fb', '#60a5fa'],
      });
  }, []);

  const fireConfetti = useCallback(() => {
    makeShot(0.25, { spread: 26, startVelocity: 55 });
    makeShot(0.2, { spread: 60 });
    makeShot(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    makeShot(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    makeShot(0.1, { spread: 120, startVelocity: 45 });
  }, [makeShot]);

  useEffect(() => {
    if (fire) {
      fireConfetti();
      // Lancer une deuxieme salve apres un court delai
      const timer = setTimeout(() => fireConfetti(), 300);
      return () => clearTimeout(timer);
    }
  }, [fire, fireConfetti]);

  return <ReactCanvasConfetti refConfetti={getInstance} style={canvasStyles} />;
}
