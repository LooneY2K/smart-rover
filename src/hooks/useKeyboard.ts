import { useEffect } from 'react';
import { useRoverStore } from '@/store/roverStore';
import type { Direction } from '@/types/rover';

/**
 * Maps keyboard input to rover direction. Combines W/A/S/D and arrows,
 * supports diagonal motion (e.g. W+D = forward-right).
 */
export function useKeyboard() {
  useEffect(() => {
    const pressed = new Set<string>();

    const compute = (): Direction => {
      const fwd = pressed.has('w') || pressed.has('arrowup');
      const back = pressed.has('s') || pressed.has('arrowdown');
      const left = pressed.has('a') || pressed.has('arrowleft');
      const right = pressed.has('d') || pressed.has('arrowright');
      if (fwd && right) return 'forward-right';
      if (fwd && left) return 'forward-left';
      if (back && right) return 'backward-right';
      if (back && left) return 'backward-left';
      if (fwd) return 'forward';
      if (back) return 'backward';
      if (left) return 'left';
      if (right) return 'right';
      return 'stop';
    };

    const onDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (
        k === 'w' || k === 'a' || k === 's' || k === 'd' ||
        k === 'arrowup' || k === 'arrowdown' || k === 'arrowleft' || k === 'arrowright'
      ) {
        pressed.add(k);
        useRoverStore.getState().setDirection(compute());
        e.preventDefault();
      } else if (k === ' ') {
        pressed.clear();
        useRoverStore.getState().setDirection('stop');
        e.preventDefault();
      }
    };
    const onUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      pressed.delete(k);
      useRoverStore.getState().setDirection(compute());
    };

    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, []);
}
