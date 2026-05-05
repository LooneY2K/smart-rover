'use client';

import { Download, Trash2 } from 'lucide-react';
import { useRoverStore } from '@/store/roverStore';

/** ESP8266 Data Logger panel — matches Fig. 3 of the paper:
 *   "ESP8266 Data Logger" title, then a table with Time | Distance | Angle. */
export function DataLogger() {
  const log = useRoverStore((s) => s.log);
  const clearLog = useRoverStore((s) => s.clearLog);
  const interval = useRoverStore((s) => s.settings.refreshInterval);

  const onExport = () => {
    const header = 'Time,Distance (cm),Angle (deg)\n';
    const body = log
      .slice()
      .reverse() // chronological for CSV
      .map((r) => `${r.time},${r.distance},${r.angle}`)
      .join('\n');
    const blob = new Blob([header + body], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smart-rover-log-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white text-zinc-800 rounded-md shadow-lg overflow-hidden flex flex-col">
      {/* Header bar — paper-faithful */}
      <div className="bg-zinc-100 border-b border-zinc-200 px-3 py-2 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-zinc-900">
          ESP8266 Data Logger
        </h2>
        <div className="flex items-center gap-1">
          <button
            onClick={onExport}
            disabled={log.length === 0}
            className="p-1.5 rounded text-zinc-600 hover:bg-zinc-200 disabled:opacity-40 disabled:cursor-not-allowed"
            title="Export CSV"
          >
            <Download size={14} />
          </button>
          <button
            onClick={clearLog}
            disabled={log.length === 0}
            className="p-1.5 rounded text-zinc-600 hover:bg-zinc-200 disabled:opacity-40 disabled:cursor-not-allowed"
            title="Clear log"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Refresh interval indicator */}
      <div className="bg-zinc-50 border-b border-zinc-200 text-[11px] text-zinc-500 px-3 py-1 flex items-center justify-between">
        <span>Refresh: every {interval}s</span>
        <span>{log.length} rows</span>
      </div>

      {/* Table */}
      <div className="overflow-auto max-h-[260px]">
        <table className="w-full text-xs">
          <thead className="bg-zinc-800 text-zinc-100 sticky top-0">
            <tr>
              <th className="text-left px-3 py-2 font-medium">Time</th>
              <th className="text-left px-3 py-2 font-medium">Distance</th>
              <th className="text-left px-3 py-2 font-medium">Angle</th>
            </tr>
          </thead>
          <tbody>
            {log.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  className="text-center text-zinc-400 italic py-6"
                >
                  Waiting for sensor data…
                </td>
              </tr>
            )}
            {log.map((row, i) => (
              <tr
                key={row.id}
                className={i % 2 === 0 ? 'bg-white' : 'bg-zinc-50'}
              >
                <td className="px-3 py-1.5 font-mono text-zinc-700">
                  {row.time}
                </td>
                <td className="px-3 py-1.5 font-mono text-zinc-900">
                  {row.distance.toFixed(2)}
                </td>
                <td className="px-3 py-1.5 font-mono text-zinc-900">
                  {row.angle.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
