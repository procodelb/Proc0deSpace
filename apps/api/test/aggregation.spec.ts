import { describe, expect, it } from 'vitest';
import { secondsWithinDay } from '../src/modules/analytics/aggregation.js';

describe('secondsWithinDay', () => {
  it('clamps sessions at day boundaries', () => {
    const seconds = secondsWithinDay(new Date('2026-01-10T00:00:00.000Z'), [
      {
        startedAt: new Date('2026-01-09T23:59:00.000Z'),
        endedAt: new Date('2026-01-10T00:01:00.000Z')
      }
    ]);

    expect(seconds).toBe(60);
  });

  it('handles open-ended sessions', () => {
    const seconds = secondsWithinDay(new Date('2026-01-10T00:00:00.000Z'), [
      {
        startedAt: new Date('2026-01-10T23:59:00.000Z'),
        endedAt: null
      }
    ]);

    expect(seconds).toBe(60);
  });
});
