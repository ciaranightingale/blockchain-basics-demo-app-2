import { describe, it, expect } from 'vitest';
import { keccak256, toUtf8Bytes } from 'ethers';
import {
  hashInput,
  computeBlockHash,
  getActiveValidators,
  getTotalActiveStake,
  selectValidatorForSlot,
  tallyVotes,
  requiredStakeForFinality,
  hasSupermajority,
} from './consensus';
import type { Validator, Vote } from './types';

function validator(name: string, stake: number, opts: Partial<Validator> = {}): Validator {
  return {
    id: name,
    address: `0x${name}`,
    name,
    stake,
    isActive: true,
    isMalicious: false,
    slashingRisk: 0,
    rewards: 0,
    uptime: 100,
    ...opts,
  };
}

function vote(v: Validator, voteType: 'approve' | 'reject'): Vote {
  return { validatorName: v.name, stake: v.stake, isMalicious: v.isMalicious, voteType };
}

describe('hashInput', () => {
  it('hashes UTF-8 bytes for plain text', () => {
    expect(hashInput('hello')).toBe(keccak256(toUtf8Bytes('hello')));
  });

  it('hashes raw bytes for 0x-hex input', () => {
    expect(hashInput('0xdeadbeef')).toBe(keccak256('0xdeadbeef'));
  });

  it('is deterministic', () => {
    expect(hashInput('block')).toBe(hashInput('block'));
  });
});

describe('computeBlockHash', () => {
  it('hashes the concatenation of its fields', () => {
    expect(computeBlockHash(1, 'data', '0xprev', 'Alice')).toBe(hashInput('1data0xprevAlice'));
  });

  it('changes when any field changes (tamper-evidence)', () => {
    const base = computeBlockHash(1, 'data', '0xprev', 'Alice');
    expect(computeBlockHash(2, 'data', '0xprev', 'Alice')).not.toBe(base);
    expect(computeBlockHash(1, 'data!', '0xprev', 'Alice')).not.toBe(base);
    expect(computeBlockHash(1, 'data', '0xprev', 'Bob')).not.toBe(base);
  });
});

describe('active validators & stake', () => {
  const validators = [
    validator('Alice', 32),
    validator('Bob', 64, { isActive: false }),
    validator('Carol', 96),
  ];

  it('filters to active validators only', () => {
    expect(getActiveValidators(validators).map((v) => v.name)).toEqual(['Alice', 'Carol']);
  });

  it('sums stake of active validators only', () => {
    expect(getTotalActiveStake(validators)).toBe(128);
  });
});

describe('selectValidatorForSlot', () => {
  const validators = [validator('Alice', 30), validator('Bob', 70)];

  it('returns a placeholder when there are no active validators', () => {
    expect(selectValidatorForSlot([validator('X', 10, { isActive: false })], 5)).toBe(
      'No Active Validator'
    );
  });

  it('is deterministic for a given slot', () => {
    expect(selectValidatorForSlot(validators, 42)).toBe(selectValidatorForSlot(validators, 42));
  });

  it('returns a "name (address)" label of an active validator', () => {
    const result = selectValidatorForSlot(validators, 7);
    expect(['Alice (0xAlice)', 'Bob (0xBob)']).toContain(result);
  });

  it('is weighted by stake across many slots', () => {
    let bob = 0;
    for (let slot = 0; slot < 1000; slot++) {
      if (selectValidatorForSlot(validators, slot).startsWith('Bob')) bob++;
    }
    // Bob holds 70% of stake, so he should be selected far more often than Alice.
    expect(bob).toBeGreaterThan(500);
  });
});

describe('tallyVotes', () => {
  const alice = validator('Alice', 32);
  const bob = validator('Bob', 64);
  const carol = validator('Carol', 96);

  it('ignores validators that have not voted (null)', () => {
    const tally = tallyVotes([vote(alice, 'approve'), null, vote(bob, 'reject')]);
    expect(tally.yesStake).toBe(32);
    expect(tally.noStake).toBe(64);
    expect(tally.yesVotes).toHaveLength(1);
    expect(tally.noVotes).toHaveLength(1);
  });

  it('sums stake by vote type', () => {
    const tally = tallyVotes([vote(alice, 'approve'), vote(carol, 'approve'), vote(bob, 'reject')]);
    expect(tally.yesStake).toBe(128);
    expect(tally.noStake).toBe(64);
  });

  it('returns zeroes for no votes', () => {
    expect(tallyVotes([null, null])).toMatchObject({ yesStake: 0, noStake: 0 });
  });
});

describe('finality (2/3 supermajority)', () => {
  it('requires two-thirds of total stake', () => {
    expect(requiredStakeForFinality(300)).toBeCloseTo(200);
  });

  it('finalizes at exactly two-thirds', () => {
    expect(hasSupermajority(200, 300)).toBe(true);
  });

  it('does not finalize just below two-thirds', () => {
    expect(hasSupermajority(199, 300)).toBe(false);
  });

  it('a single validator with >1/3 stake can block finality', () => {
    // 96 of 192 total is only half; the other 96 alone is exactly 1/2 < 2/3.
    expect(hasSupermajority(96, 192)).toBe(false);
  });
});
