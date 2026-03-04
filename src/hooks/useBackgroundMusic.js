import { useRef, useCallback, useState, useEffect } from 'react';

// Musique d'ambiance melancolique et douce avec Web Audio API
// Accords mineurs, tempo lent, arpegges delicats
export function useBackgroundMusic() {
  const audioCtxRef = useRef(null);
  const nodesRef = useRef([]);
  const intervalRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const getContext = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtxRef.current;
  }, []);

  // Jouer une note douce avec filtre passe-bas pour un son chaud
  const playNote = useCallback((ctx, freq, startTime, duration, vol = 0.04) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    // Filtre passe-bas tres doux pour un son feutre
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, startTime);
    filter.Q.setValueAtTime(1, startTime);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    // Envelope lente : fade-in doux, sustain, fade-out long
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + 0.4);
    gain.gain.setValueAtTime(vol, startTime + duration * 0.6);
    gain.gain.linearRampToValueAtTime(0, startTime + duration);

    osc.start(startTime);
    osc.stop(startTime + duration);

    nodesRef.current.push(osc);
    return osc;
  }, []);

  // Pad d'ambiance (note longue et douce en arriere-plan)
  const playPad = useCallback((ctx, freq, startTime, duration, vol = 0.02) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(600, startTime);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + 1);
    gain.gain.setValueAtTime(vol, startTime + duration - 1.5);
    gain.gain.linearRampToValueAtTime(0, startTime + duration);

    osc.start(startTime);
    osc.stop(startTime + duration);

    nodesRef.current.push(osc);
  }, []);

  // Progression melancolique en accords mineurs
  const startMusic = useCallback(() => {
    try {
      const ctx = getContext();
      if (ctx.state === 'suspended') ctx.resume();

      // Accords mineurs melancoliques (Hz)
      const chords = [
        [220.00, 261.63, 329.63],    // La mineur (Am)
        [196.00, 246.94, 293.66],    // Sol mineur-ish
        [174.61, 220.00, 261.63],    // Fa majeur (contraste doux)
        [164.81, 196.00, 246.94],    // Mi mineur (Em)
        [220.00, 261.63, 329.63],    // Retour La mineur
        [196.00, 233.08, 293.66],    // Sol (melancolique)
        [174.61, 220.00, 277.18],    // Fa (suspendu)
        [164.81, 207.65, 246.94],    // Mi mineur doux
      ];

      let chordIndex = 0;

      const playChord = () => {
        if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') return;

        const ctx = audioCtxRef.current;
        const chord = chords[chordIndex % chords.length];
        const now = ctx.currentTime;

        // Arpege lent et delicat - notes espacees
        chord.forEach((freq, i) => {
          // Note principale - douce et lente
          playNote(ctx, freq, now + i * 0.7, 4.5, 0.035);
          // Harmonique haute tres douce (une octave au dessus)
          playNote(ctx, freq * 2, now + i * 0.7 + 0.35, 3, 0.012);
        });

        // Pad de fond - note basse tenue
        playPad(ctx, chord[0] / 2, now, 5.5, 0.018);
        // Deuxieme pad une quinte au dessus
        playPad(ctx, chord[0] * 0.75, now + 0.5, 5, 0.01);

        chordIndex++;
      };

      // Tempo plus lent pour l'ambiance melancolique (5.5 sec entre accords)
      playChord();
      intervalRef.current = setInterval(playChord, 5500);
      setIsPlaying(true);
    } catch (e) { /* silently fail */ }
  }, [getContext, playNote, playPad]);

  const stopMusic = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    nodesRef.current.forEach(node => {
      try { node.stop(); } catch (e) { /* already stopped */ }
    });
    nodesRef.current = [];
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  }, [isPlaying, startMusic, stopMusic]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopMusic();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
    };
  }, [stopMusic]);

  return { isPlaying, toggle, play: startMusic, pause: stopMusic };
}
