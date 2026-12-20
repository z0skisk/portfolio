const TIME_UNITS: [number, string][] = [
  [31536000, 'y'],
  [2592000, 'mo'],
  [86400, 'd'],
  [3600, 'h'],
  [60, 'm'],
];

export function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  for (const [unitSeconds, label] of TIME_UNITS) {
    const value = Math.floor(seconds / unitSeconds);
    if (value >= 1) return `${value}${label} ago`;
  }
  return 'just now';
}
