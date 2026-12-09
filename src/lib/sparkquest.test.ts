import { describe, expect, it } from 'vitest';
import { STARTING_COINS, tradeDay, worldMetrics, worldReady, ADVENTURES } from './sparkquest';
describe('SparkQuest game rules', () => {
  it('gives an entrepreneur exactly 100 fictional starting coins', () => expect(STARTING_COINS).toBe(100));
  it('calculates expenses, revenue and profit from the actual trade', () => {
    const result = tradeDay(10, 5, 2, 1, 'beginner', 'shelter');
    expect(result.sold).toBe(10); expect(result.expenses).toBe(20); expect(result.revenue).toBe(50); expect(result.profit).toBe(30);
  });
  it('never sells more products than purchased supplies', () => expect(tradeDay(3, 4, 2, 1, 'advanced', 'quality').sold).toBe(3));
  it('makes high prices reduce advanced customer demand', () => expect(tradeDay(12, 9, 2, 1, 'advanced', '').sold).toBeLessThan(tradeDay(12, 4, 2, 1, 'advanced', '').sold));
  it('requires school, food, sustainable energy and habitat before town completion', () => {
    const cells = ['house', 'school', 'garden', 'solar', 'park', 'forest', 'road'] as const;
    expect(worldReady([...cells], 'beginner')).toBe(true);
    expect(worldReady(cells.filter(x => x !== 'garden'), 'beginner')).toBe(false);
    expect(worldReady([...cells], 'advanced')).toBe(false);
    expect(worldMetrics([...cells]).cost).toBe(77);
  });
  it('provides all five requested adventures', () => expect(ADVENTURES.map(a => a.id)).toEqual(['entrepreneur', 'island', 'inventor', 'world', 'time']));
});
