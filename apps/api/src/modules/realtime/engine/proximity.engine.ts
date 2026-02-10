export type Position = { userId: string; x: number; y: number; floorId: string };

export function computeNeighbors(positions: Position[], radius: number) {
  const neighbors = new Map<string, Set<string>>();

  for (const p of positions) {
    neighbors.set(p.userId, new Set());
  }

  for (let i = 0; i < positions.length; i += 1) {
    for (let j = i + 1; j < positions.length; j += 1) {
      const a = positions[i];
      const b = positions[j];
      if (a.floorId !== b.floorId) continue;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d <= radius) {
        neighbors.get(a.userId)?.add(b.userId);
        neighbors.get(b.userId)?.add(a.userId);
      }
    }
  }

  return neighbors;
}
