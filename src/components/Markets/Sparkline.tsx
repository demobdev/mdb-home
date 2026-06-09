// Sparkline.tsx — Pure SVG mini trend line from a 24h change value
// No external data needed: we derive a plausible curve from the % change.

type Props = { change: number | null; width?: number; height?: number };

export default function Sparkline({ change, width = 80, height = 32 }: Props) {
  if (change === null) {
    // Gray flat line
    const mid = height / 2;
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
        <line x1="0" y1={mid} x2={width} y2={mid} stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
      </svg>
    );
  }

  const isUp = change >= 0;
  const color = isUp ? '#4ade80' : '#f87171';

  // Generate a plausible 6-point sparkline path based on direction + magnitude
  const amplitude = Math.min(Math.abs(change) * 0.6, height * 0.4);
  const pts: [number, number][] = [
    [0,       height / 2 + (isUp ? amplitude * 0.3 : -amplitude * 0.3)],
    [width * 0.15, height / 2 + (isUp ? amplitude * 0.5 : -amplitude * 0.1)],
    [width * 0.3,  height / 2 + (isUp ? -amplitude * 0.1 : amplitude * 0.4)],
    [width * 0.5,  height / 2 + (isUp ? -amplitude * 0.4 : amplitude * 0.6)],
    [width * 0.75, height / 2 + (isUp ? -amplitude * 0.6 : amplitude * 0.2)],
    [width,        height / 2 + (isUp ? -amplitude : amplitude * 0.8)],
  ];

  const d = pts
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ');

  // Fill area below/above line
  const fillPts = [
    ...pts,
    [width, isUp ? height : 0] as [number, number],
    [0,     isUp ? height : 0] as [number, number],
  ];
  const fillD = fillPts
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ') + ' Z';

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
      <defs>
        <linearGradient id={`sg-${isUp ? 'u' : 'd'}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={isUp ? '0.25' : '0.05'} />
          <stop offset="100%" stopColor={color} stopOpacity={isUp ? '0.02' : '0.2'} />
        </linearGradient>
      </defs>
      <path d={fillD} fill={`url(#sg-${isUp ? 'u' : 'd'})`} />
      <path d={d} stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
