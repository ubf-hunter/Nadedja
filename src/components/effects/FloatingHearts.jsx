import { useMemo, createElement } from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';

const heartIcons = [
  { Component: Heart, color: '#c084fc', fill: '#c084fc' },
  { Component: Heart, color: '#ff6b9d', fill: '#ff6b9d' },
  { Component: Heart, color: '#f093fb', fill: '#f093fb' },
  { Component: Sparkles, color: '#fbbf24', fill: 'none' },
  { Component: Star, color: '#c084fc', fill: '#c084fc' },
  { Component: Heart, color: '#a78bfa', fill: '#a78bfa' },
];

export default function FloatingHearts({ count = 15 }) {
  const hearts = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const iconData = heartIcons[i % heartIcons.length];
      const pixelSize = 12 + Math.floor(Math.random() * 14);
      return {
        id: i,
        icon: createElement(iconData.Component, {
          size: pixelSize,
          color: iconData.color,
          fill: iconData.fill,
          strokeWidth: 1.5,
        }),
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 5}s`,
        duration: `${3 + Math.random() * 4}s`,
        opacity: 0.3 + Math.random() * 0.5,
      };
    });
  }, [count]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      {hearts.map((heart) => (
        <span
          key={heart.id}
          style={{
            position: 'absolute',
            left: heart.left,
            bottom: '-2rem',
            opacity: heart.opacity,
            animation: `floatUp ${heart.duration} ${heart.delay} infinite linear`,
            display: 'flex',
          }}
        >
          {heart.icon}
        </span>
      ))}
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
