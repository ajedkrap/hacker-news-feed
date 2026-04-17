export const formatRelativeTime = (unixTimestamp: number): string => {
    const now = Date.now() / 1000;      // current time in seconds
    const diff = now - unixTimestamp;
  
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  
    return new Date(unixTimestamp * 1000).toLocaleDateString();
  };
  