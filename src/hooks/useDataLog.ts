import { useEffect } from 'react';
import { useRoverStore } from '@/store/roverStore';
import { formatTime, metresToCm, wrap360 } from '@/lib/sensorMath';

/**
 * Pushes a row into the data log on every refresh interval — mirrors the
 * paper's "each input and motor output is refreshed on a 5 second interval".
 */
export function useDataLog() {
  const interval = useRoverStore((s) => s.settings.refreshInterval);

  useEffect(() => {
    const id = window.setInterval(() => {
      const { ultrasonicDistance, heading, pushLogRow } =
        useRoverStore.getState();
      pushLogRow({
        time: formatTime(new Date()),
        distance: metresToCm(ultrasonicDistance),
        angle: Math.round(wrap360(heading + 180)), // 0–360 like paper
      });
    }, Math.max(0.25, interval) * 1000);
    return () => window.clearInterval(id);
  }, [interval]);
}
