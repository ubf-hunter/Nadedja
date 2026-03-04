import { createContext, useContext } from 'react';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { useBackgroundMusic } from '../hooks/useBackgroundMusic';

const SoundContext = createContext(null);

export function SoundProvider({ children }) {
  const sfx = useSoundEffects();
  const music = useBackgroundMusic();

  return (
    <SoundContext.Provider value={{ sfx, music }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return context;
}
