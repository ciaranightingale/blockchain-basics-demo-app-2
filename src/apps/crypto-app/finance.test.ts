import { describe, it, expect } from 'vitest';
import {
  calculateExchangeRate,
  calculateSwapOutput,
  calculateProjectedRewards,
  daysBetween,
} from './finance';

describe('calculateExchangeRate', () => {
  it('is the price ratio with zero slippage', () => {
    // 1 ETH @ $2500 -> USDC @ $1 = 2500 USDC per ETH
    expect(calculateExchangeRate(2500, 1, 0)).toBe(2500);
  });

  it('reduces the rate by the slippage percentage', () => {
    expect(calculateExchangeRate(2500, 1, 0.5)).toBeCloseTo(2487.5);
  });

  it('inverts for the reverse direction', () => {
    expect(calculateExchangeRate(1, 2500, 0)).toBeCloseTo(0.0004);
  });
});

describe('calculateSwapOutput', () => {
  it('scales the exchange rate by the input amount', () => {
    // 2 ETH -> USDC with 0.5% slippage
    expect(calculateSwapOutput(2, 2500, 1, 0.5)).toBeCloseTo(4975);
  });

  it('returns zero for a zero input', () => {
    expect(calculateSwapOutput(0, 2500, 1, 0.5)).toBe(0);
  });

  it('applies more slippage -> less output', () => {
    const low = calculateSwapOutput(1, 2500, 1, 0.1);
    const high = calculateSwapOutput(1, 2500, 1, 5);
    expect(high).toBeLessThan(low);
  });
});

describe('calculateProjectedRewards', () => {
  it('gives the full APY over a full year', () => {
    // 1000 @ 10% APY for 365 days = 100
    expect(calculateProjectedRewards(1000, 10, 365)).toBeCloseTo(100);
  });

  it('prorates over a partial period', () => {
    // half a year at 10% on 1000 = 50
    expect(calculateProjectedRewards(1000, 10, 182.5)).toBeCloseTo(50);
  });

  it('defaults to a one-year projection', () => {
    expect(calculateProjectedRewards(1000, 5)).toBeCloseTo(50);
  });

  it('is zero for a zero balance', () => {
    expect(calculateProjectedRewards(0, 10, 365)).toBe(0);
  });
});

describe('daysBetween', () => {
  const DAY = 1000 * 60 * 60 * 24;

  it('counts whole days between timestamps', () => {
    expect(daysBetween(0, 30 * DAY)).toBe(30);
  });

  it('floors partial days', () => {
    expect(daysBetween(0, 5 * DAY + DAY / 2)).toBe(5);
  });

  it('is zero within the same day', () => {
    expect(daysBetween(1000, 1000 + DAY - 1)).toBe(0);
  });
});
