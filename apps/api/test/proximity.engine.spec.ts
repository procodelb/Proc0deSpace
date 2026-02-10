import { describe, expect, it } from 'vitest';
import { computeNeighbors } from '../src/modules/realtime/engine/proximity.engine.js';

describe('computeNeighbors', () => {
  it('connects users inside radius on same floor', () => {
    const result = computeNeighbors(
      [
        { userId: 'a', x: 0, y: 0, floorId: 'f1' },
        { userId: 'b', x: 50, y: 40, floorId: 'f1' },
        { userId: 'c', x: 500, y: 500, floorId: 'f1' }
      ],
      100
    );

    expect(result.get('a')).toEqual(new Set(['b']));
    expect(result.get('b')).toEqual(new Set(['a']));
    expect(result.get('c')).toEqual(new Set());
  });

  it('never connects users on different floors', () => {
    const result = computeNeighbors(
      [
        { userId: 'a', x: 0, y: 0, floorId: 'f1' },
        { userId: 'b', x: 0, y: 0, floorId: 'f2' }
      ],
      100
    );

    expect(result.get('a')).toEqual(new Set());
    expect(result.get('b')).toEqual(new Set());
  });
});
