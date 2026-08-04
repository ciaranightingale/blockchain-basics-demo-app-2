import { keccak256, toUtf8Bytes } from 'ethers';
import type { Validator, Vote } from './types';

/**
 * Pure proof-of-stake consensus helpers, extracted from the demo components so
 * they can be reasoned about and unit-tested in isolation.
 */

/** Keccak-256 of an input: hashes raw bytes for 0x-hex input, UTF-8 bytes otherwise. */
export function hashInput(input: string): string {
  const isHexData = /^0x[0-9a-fA-F]+$/.test(input);
  return isHexData ? keccak256(input) : keccak256(toUtf8Bytes(input));
}

/** Deterministic block hash over (blockNumber, data, prevHash, validator). */
export function computeBlockHash(
  block: number,
  data: string,
  prevHash: string,
  validator: string
): string {
  return hashInput(`${block}${data}${prevHash}${validator}`);
}

export function getActiveValidators(validators: Validator[]): Validator[] {
  return validators.filter((v) => v.isActive);
}

/** Total stake across active validators only. */
export function getTotalActiveStake(validators: Validator[]): number {
  return getActiveValidators(validators).reduce((sum, v) => sum + v.stake, 0);
}

/**
 * Pseudo-random, stake-weighted proposer selection for a slot. Deterministic in
 * the slot number so the demo is reproducible. Returns a "name (address)" label.
 */
export function selectValidatorForSlot(
  validators: Validator[],
  slotNumber: number
): string {
  const active = getActiveValidators(validators);
  const totalStake = getTotalActiveStake(validators);

  if (active.length === 0) return 'No Active Validator';

  const seed = slotNumber * 1337;
  const random = (seed % 1000) / 1000;
  let cumulativeStake = 0;

  for (const validator of active) {
    cumulativeStake += validator.stake / totalStake;
    if (random < cumulativeStake) {
      return `${validator.name} (${validator.address})`;
    }
  }

  return `${active[0].name} (${active[0].address})`;
}

export interface VoteTally {
  yesStake: number;
  noStake: number;
  yesVotes: Vote[];
  noVotes: Vote[];
}

/** Tally cast votes (nulls = not yet voted) into approve/reject stake totals. */
export function tallyVotes(votes: Array<Vote | null>): VoteTally {
  const cast = votes.filter((v): v is Vote => v !== null);
  const yesVotes = cast.filter((v) => v.voteType === 'approve');
  const noVotes = cast.filter((v) => v.voteType === 'reject');
  const sumStake = (vs: Vote[]) => vs.reduce((s, v) => s + v.stake, 0);
  return {
    yesStake: sumStake(yesVotes),
    noStake: sumStake(noVotes),
    yesVotes,
    noVotes,
  };
}

/** Ethereum finality needs at least two-thirds of total stake attesting. */
export function requiredStakeForFinality(totalStake: number): number {
  return (totalStake * 2) / 3;
}

export function hasSupermajority(yesStake: number, totalStake: number): boolean {
  return yesStake >= requiredStakeForFinality(totalStake);
}
