import { describe, it, expect } from 'vitest';
import { isValidElement, type ReactElement } from 'react';
import { renderMessageWithLinks } from './linkRenderer';

type AnchorProps = { href: string; children: string; rel: string; target: string };

describe('renderMessageWithLinks', () => {
  it('returns the plain text unchanged when there are no links', () => {
    expect(renderMessageWithLinks('No links here.')).toEqual(['No links here.']);
  });

  it('renders a known pattern as an anchor with the correct href and text', () => {
    const url = 'https://en.wikipedia.org/wiki/Hyperinflation_in_Zimbabwe';
    const parts = renderMessageWithLinks(
      `Prices doubled. learn more about Zimbabwe's hyperinflation: ${url}`
    ) as unknown[];

    const anchor = parts.find((p) => isValidElement(p)) as ReactElement<AnchorProps> | undefined;
    expect(anchor).toBeDefined();
    expect(anchor!.props.href).toBe(url);
    expect(anchor!.props.children).toBe("learn more about Zimbabwe's hyperinflation");
  });

  it('opens links safely in a new tab', () => {
    const url = 'https://example.com/policy';
    const parts = renderMessageWithLinks(
      `Learn more about Nigeria's cash withdrawal policy: ${url}`
    ) as unknown[];

    const anchor = parts.find((p) => isValidElement(p)) as ReactElement<AnchorProps>;
    expect(anchor.props.target).toBe('_blank');
    expect(anchor.props.rel).toBe('noopener noreferrer');
  });

  it('preserves the text surrounding a link', () => {
    const url = 'https://example.com/x';
    const parts = renderMessageWithLinks(
      `Before. Learn more about threats to civil liberties: ${url} After.`
    ) as unknown[];

    const text = parts.filter((p) => typeof p === 'string').join('');
    expect(text).toContain('Before.');
    expect(text).toContain('After.');
  });
});
