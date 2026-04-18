import { parseDomain } from '../api';

describe('parseDomain', () => {
  it('extracts domain from a full URL', () => {
    expect(parseDomain('https://github.com/facebook/react')).toBe('github.com');
  });

  it('removes www. prefix', () => {
    expect(parseDomain('https://www.nytimes.com/article')).toBe('nytimes.com');
  });

  it('handles URLs with subdomains', () => {
    expect(parseDomain('https://blog.cloudflare.com/post')).toBe('blog.cloudflare.com');
  });

  it('returns "unknown" for invalid URLs', () => {
    expect(parseDomain('not-a-url')).toBe('unknown');
  });

  it('returns "unknown" for empty string', () => {
    expect(parseDomain('')).toBe('unknown');
  });
});
