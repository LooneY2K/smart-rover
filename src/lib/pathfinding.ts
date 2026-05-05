/**
 * A* pathfinding on a 2D occupancy grid (matches Future Scope from the paper:
 * "We can generate cost maps using pre-made algorithms to make the rover navigate").
 *
 * Cells: true = blocked, false = free.
 */

export interface GridPoint {
  x: number;
  y: number;
}

interface Node extends GridPoint {
  g: number;
  h: number;
  f: number;
  parent: Node | null;
}

const heuristic = (a: GridPoint, b: GridPoint): number =>
  Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

const NEIGHBOURS: Array<[number, number, number]> = [
  [1, 0, 1],
  [-1, 0, 1],
  [0, 1, 1],
  [0, -1, 1],
  [1, 1, Math.SQRT2],
  [1, -1, Math.SQRT2],
  [-1, 1, Math.SQRT2],
  [-1, -1, Math.SQRT2],
];

const key = (p: GridPoint) => `${p.x},${p.y}`;

export function aStar(
  grid: boolean[][],
  start: GridPoint,
  goal: GridPoint
): GridPoint[] | null {
  const w = grid[0].length;
  const h = grid.length;
  if (
    start.x < 0 || start.x >= w || start.y < 0 || start.y >= h ||
    goal.x < 0 || goal.x >= w || goal.y < 0 || goal.y >= h ||
    grid[goal.y][goal.x] || grid[start.y][start.x]
  ) {
    return null;
  }

  const open: Node[] = [];
  const closed = new Set<string>();
  const startNode: Node = {
    ...start,
    g: 0,
    h: heuristic(start, goal),
    f: heuristic(start, goal),
    parent: null,
  };
  open.push(startNode);

  while (open.length > 0) {
    open.sort((a, b) => a.f - b.f);
    const current = open.shift()!;
    if (current.x === goal.x && current.y === goal.y) {
      const path: GridPoint[] = [];
      let n: Node | null = current;
      while (n) {
        path.unshift({ x: n.x, y: n.y });
        n = n.parent;
      }
      return path;
    }
    closed.add(key(current));

    for (const [dx, dy, cost] of NEIGHBOURS) {
      const nx = current.x + dx;
      const ny = current.y + dy;
      if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
      if (grid[ny][nx]) continue;
      // Prevent diagonal "corner cutting" through a blocked cell
      if (dx !== 0 && dy !== 0) {
        if (grid[current.y][current.x + dx] || grid[current.y + dy][current.x]) {
          continue;
        }
      }
      const k = `${nx},${ny}`;
      if (closed.has(k)) continue;
      const g = current.g + cost;
      const existing = open.find((n) => n.x === nx && n.y === ny);
      if (existing && existing.g <= g) continue;
      const node: Node = {
        x: nx,
        y: ny,
        g,
        h: heuristic({ x: nx, y: ny }, goal),
        f: g + heuristic({ x: nx, y: ny }, goal),
        parent: current,
      };
      if (existing) {
        existing.g = node.g;
        existing.h = node.h;
        existing.f = node.f;
        existing.parent = node.parent;
      } else {
        open.push(node);
      }
    }
  }

  return null;
}

/** Convert continuous world XZ to grid coordinates. */
export function worldToGrid(
  worldX: number,
  worldZ: number,
  cellSize: number,
  gridSize: number
): GridPoint {
  const half = (gridSize * cellSize) / 2;
  const x = Math.floor((worldX + half) / cellSize);
  const y = Math.floor((worldZ + half) / cellSize);
  return {
    x: Math.max(0, Math.min(gridSize - 1, x)),
    y: Math.max(0, Math.min(gridSize - 1, y)),
  };
}

/** Convert grid coords back to world XZ (cell centre). */
export function gridToWorld(
  p: GridPoint,
  cellSize: number,
  gridSize: number
): [number, number] {
  const half = (gridSize * cellSize) / 2;
  return [
    p.x * cellSize - half + cellSize / 2,
    p.y * cellSize - half + cellSize / 2,
  ];
}
