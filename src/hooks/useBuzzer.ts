import { useEffect, useRef } from 'react';
import { useRoverStore } from '@/store/roverStore';

/**
 * Web Audio buzzer. Plays a square-wave beep while the rover is inside the
 * detection bubble (matches paper: "if any obstacle is found within the
 * specified range, the buzzer will activate").
 */
export function useBuzzer() {
  const ctxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const inBubble = useRoverStore((s) => s.inBubble);
  const enabled = useRoverStore((s) => s.settings.buzzerEnabled);

  useEffect(() => {
    if (!enabled || !inBubble) {
      // stop
      if (gainRef.current && ctxRef.current) {
        gainRef.current.gain.setTargetAtTime(0, ctxRef.current.currentTime, 0.02);
      }
      return;
    }

    // Lazy-init audio context (browsers require gesture but resume() handles it)
    if (!ctxRef.current) {
      const Ctx = window.AudioContext || (window as any).webkitAudioContext;
      ctxRef.current = new Ctx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});

    if (!oscRef.current) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = 880; // A5 — passive piezo buzzer-ish
      gain.gain.value = 0;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      oscRef.current = osc;
      gainRef.current = gain;
    }
    // pulsed beep
    const gain = gainRef.current!;
    const t = ctx.currentTime;
    gain.gain.cancelScheduledValues(t);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.07, t + 0.02);
    gain.gain.setValueAtTime(0.07, t + 0.18);
    gain.gain.linearRampToValueAtTime(0, t + 0.22);

    const id = window.setInterval(() => {
      if (!ctxRef.current || !gainRef.current) return;
      const t2 = ctxRef.current.currentTime;
      const g = gainRef.current.gain;
      g.cancelScheduledValues(t2);
      g.setValueAtTime(0, t2);
      g.linearRampToValueAtTime(0.07, t2 + 0.02);
      g.setValueAtTime(0.07, t2 + 0.18);
      g.linearRampToValueAtTime(0, t2 + 0.22);
    }, 320);

    return () => window.clearInterval(id);
  }, [enabled, inBubble]);

  useEffect(() => {
    return () => {
      try {
        oscRef.current?.stop();
        ctxRef.current?.close();
      } catch {
        // ignore
      }
    };
  }, []);
}
