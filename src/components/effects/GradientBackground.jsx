export default function GradientBackground({ variant = 'default' }) {
  const gradients = {
    default: 'radial-gradient(ellipse at 20% 50%, rgba(102, 126, 234, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, rgba(240, 147, 251, 0.1) 0%, transparent 50%)',
    warm: 'radial-gradient(ellipse at 30% 40%, rgba(255, 107, 157, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 60%, rgba(251, 191, 36, 0.1) 0%, transparent 50%)',
    purple: 'radial-gradient(ellipse at 50% 30%, rgba(192, 132, 252, 0.2) 0%, transparent 50%), radial-gradient(ellipse at 50% 70%, rgba(102, 126, 234, 0.1) 0%, transparent 50%)',
    gold: 'radial-gradient(ellipse at 40% 50%, rgba(251, 191, 36, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 60% 50%, rgba(245, 87, 108, 0.1) 0%, transparent 50%)',
  };

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: gradients[variant] || gradients.default,
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
