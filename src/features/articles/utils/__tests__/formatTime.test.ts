import { formatRelativeTime } from '../formatTime';

describe('formatRelativeTime', () => {
  it('returns "just now" for timestamps less than 60 seconds ago', () => {
    const now = Math.floor(Date.now() / 1000) - 30;
    expect(formatRelativeTime(now)).toBe('just now');
  });

  it('returns minutes ago for timestamps less than 1 hour ago', () => {
    const thirtyMinsAgo = Math.floor(Date.now() / 1000) - 1800;
    expect(formatRelativeTime(thirtyMinsAgo)).toBe('30m ago');
  });

  it('returns hours ago for timestamps less than 24 hours ago', () => {
    const fiveHoursAgo = Math.floor(Date.now() / 1000) - 18000;
    expect(formatRelativeTime(fiveHoursAgo)).toBe('5h ago');
  });

  it('returns days ago for timestamps less than 7 days ago', () => {
    const threeDaysAgo = Math.floor(Date.now() / 1000) - 259200;
    expect(formatRelativeTime(threeDaysAgo)).toBe('3d ago');
  });
});
