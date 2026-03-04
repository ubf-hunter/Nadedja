import { useRef, useEffect, useCallback, useState } from 'react';

export function useAudio(src) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!src) return;

    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.3;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, [src]);

  const toggle = useCallback(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {
        // Autoplay bloque par le navigateur, c'est normal
      });
      setIsPlaying(true);
    }
  }, [isPlaying]);

  const play = useCallback(() => {
    if (!audioRef.current || isPlaying) return;
    audioRef.current.play().catch(() => {});
    setIsPlaying(true);
  }, [isPlaying]);

  const pause = useCallback(() => {
    if (!audioRef.current || !isPlaying) return;
    audioRef.current.pause();
    setIsPlaying(false);
  }, [isPlaying]);

  return { isPlaying, toggle, play, pause };
}
