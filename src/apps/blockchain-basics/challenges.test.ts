import { describe, it, expect } from 'vitest';
import { challenges } from './challenges';

describe('challenges data', () => {
  it('has the expected number of challenges', () => {
    expect(challenges).toHaveLength(8);
  });

  it('has unique, sequential ids starting at 1', () => {
    const ids = challenges.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it('every challenge has the required non-empty fields', () => {
    for (const c of challenges) {
      expect(c.title.trim()).not.toBe('');
      expect(c.description.trim()).not.toBe('');
      expect(c.scenario.trim()).not.toBe('');
      expect(c.amount.trim()).not.toBe('');
      expect(c.failureReason.trim()).not.toBe('');
      expect(c.failureMessage.trim()).not.toBe('');
      expect(c.recipient.name.trim()).not.toBe('');
    }
  });

  it('every recipient type is one of the known kinds', () => {
    const kinds = new Set(['person', 'charity', 'business']);
    for (const c of challenges) {
      expect(kinds.has(c.recipient.type)).toBe(true);
    }
  });

  it('starts every challenge as not completed', () => {
    expect(challenges.every((c) => c.completed === false)).toBe(true);
  });
});
