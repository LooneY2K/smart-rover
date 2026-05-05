'use client';

import { useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowDownRight,
  Square,
} from 'lucide-react';
import { useRoverStore } from '@/store/roverStore';
import type { Direction } from '@/types/rover';

const BUTTONS: Array<{ dir: Direction; Icon: typeof ArrowUp; pos: string }> = [
  { dir: 'forward-left',   Icon: ArrowUpLeft,    pos: 'col-start-1 row-start-1' },
  { dir: 'forward',        Icon: ArrowUp,        pos: 'col-start-2 row-start-1' },
  { dir: 'forward-right',  Icon: ArrowUpRight,   pos: 'col-start-3 row-start-1' },
  { dir: 'left',           Icon: ArrowLeft,      pos: 'col-start-1 row-start-2' },
  { dir: 'stop',           Icon: Square,         pos: 'col-start-2 row-start-2' },
  { dir: 'right',          Icon: ArrowRight,     pos: 'col-start-3 row-start-2' },
  { dir: 'backward-left',  Icon: ArrowDownLeft,  pos: 'col-start-1 row-start-3' },
  { dir: 'backward',       Icon: ArrowDown,      pos: 'col-start-2 row-start-3' },
  { dir: 'backward-right', Icon: ArrowDownRight, pos: 'col-start-3 row-start-3' },
];

/** D-pad component visually matching Fig. 4 of the paper:
 *   ↖ ↑ ↗
 *   ←  ◯  →
 *   ↙ ↓ ↘
 *  + a speed slider, + the "IP Address: 192.168.4.1" header. */
export function ControlPad() {
  const direction = useRoverStore((s) => s.direction);
  const setDirection = useRoverStore((s) => s.setDirection);
  const speed = useRoverStore((s) => s.settings.speed);
  const updateSettings = useRoverStore((s) => s.updateSettings);
  const mode = useRoverStore((s) => s.settings.mode);

  // While a button is held, dir = that direction; on release → stop
  const [held, setHeld] = useState<Direction | null>(null);

  useEffect(() => {
    if (held) setDirection(held);
  }, [held, setDirection]);

  const onPress = (d: Direction) => {
    if (d === 'stop') {
      setHeld(null);
      setDirection('stop');
    } else {
      setHeld(d);
    }
  };
  const onRelease = () => {
    setHeld(null);
    setDirection('stop');
  };

  const disabled = mode === 'auto';

  return (
    <div className="select-none w-full max-w-[260px]">
      {/* Header — matches the screenshot's grey title-bar */}
      <div className="rounded-t-md bg-zinc-700 text-zinc-100 text-[11px] tracking-wide px-3 py-1.5 flex items-center justify-between">
        <span className="font-semibold">NodeMCU_Car</span>
        <span className="text-zinc-300">IP Address</span>
      </div>
      <div className="bg-zinc-200 text-zinc-900 text-center font-mono text-sm py-1.5 border-x border-zinc-300">
        192.168.4.1
      </div>

      {/* Pad */}
      <div className="bg-zinc-100 px-4 py-3 border-x border-zinc-300">
        <div className="grid grid-cols-3 grid-rows-3 gap-2">
          {BUTTONS.map(({ dir, Icon, pos }) => {
            const isCenter = dir === 'stop';
            const active = direction === dir && dir !== 'stop';
            return (
              <button
                key={dir}
                aria-label={dir}
                disabled={disabled}
                className={`dpad-btn ${pos} aspect-square rounded-md flex items-center justify-center
                  ${isCenter
                    ? 'bg-zinc-100 ring-2 ring-zinc-400 text-sky-500'
                    : active
                    ? 'bg-sky-400 text-white shadow-inner'
                    : 'bg-zinc-300 text-zinc-500 hover:bg-zinc-400 hover:text-zinc-700'
                  }
                  ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
                onPointerDown={(e) => {
                  e.preventDefault();
                  onPress(dir);
                }}
                onPointerUp={onRelease}
                onPointerLeave={() => held === dir && onRelease()}
                onPointerCancel={onRelease}
              >
                <Icon size={isCenter ? 18 : 22} strokeWidth={3} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Speed slider — matches the slider beneath the D-pad in Fig. 4 */}
      <div className="bg-zinc-100 px-4 pb-3 pt-1 border-x border-b border-zinc-300 rounded-b-md">
        <input
          type="range"
          min={0.1}
          max={1}
          step={0.05}
          value={speed}
          disabled={disabled}
          onChange={(e) =>
            updateSettings({ speed: parseFloat(e.target.value) })
          }
          className="w-full accent-sky-500"
          aria-label="Speed"
        />
        <div className="flex justify-between text-[10px] text-zinc-500 mt-0.5">
          <span>slow</span>
          <span className="font-mono">{Math.round(speed * 100)}%</span>
          <span>fast</span>
        </div>
      </div>
    </div>
  );
}
