/** Convert a heading angle (degrees) into a unit vector in the XZ plane. */
export function headingVector(headingDeg: number): [number, number] {
  const r = (headingDeg * Math.PI) / 180;
  return [Math.sin(r), Math.cos(r)];
}

/** Wrap an angle to [0, 360). */
export function wrap360(deg: number): number {
  const v = deg % 360;
  return v < 0 ? v + 360 : v;
}

/** Format a Date into HH:MM:SS AM/PM (matches paper Fig. 3). */
export function formatTime(d: Date): string {
  let h = d.getHours();
  const m = d.getMinutes().toString().padStart(2, '0');
  const s = d.getSeconds().toString().padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12;
  if (h === 0) h = 12;
  return `${h}:${m}:${s} ${ampm}`;
}

/** Metres → cm rounded (paper Fig. 3 reports cm). */
export function metresToCm(m: number): number {
  if (!isFinite(m)) return 1000;
  return Math.round(m * 100);
}
