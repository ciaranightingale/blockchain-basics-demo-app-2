/**
 * Pure DeFi math for the crypto demo (DEX swaps + staking rewards), extracted
 * from the components so the arithmetic can be unit-tested in isolation.
 *
 * NOTE: this is an illustrative oracle-price swap, not a constant-product AMM.
 */

/** Exchange rate from one token to another after applying slippage tolerance. */
export function calculateExchangeRate(
  fromPrice: number,
  toPrice: number,
  slippagePercent: number
): number {
  return (fromPrice / toPrice) * (1 - slippagePercent / 100);
}

/** Output amount for swapping `fromAmount` at the given prices and slippage. */
export function calculateSwapOutput(
  fromAmount: number,
  fromPrice: number,
  toPrice: number,
  slippagePercent: number
): number {
  return fromAmount * calculateExchangeRate(fromPrice, toPrice, slippagePercent);
}

/** Simple (non-compounding) projected staking rewards for a period. */
export function calculateProjectedRewards(
  amount: number,
  apyPercent: number,
  days: number = 365
): number {
  return amount * (apyPercent / 100) * (days / 365);
}

/** Whole days elapsed between two epoch-millisecond timestamps. */
export function daysBetween(fromMs: number, toMs: number): number {
  return Math.floor((toMs - fromMs) / (1000 * 60 * 60 * 24));
}
