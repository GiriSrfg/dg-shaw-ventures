// Small hand-drawn decorative shapes used as scattered accents.

export function Star({ size = 44, fill = "#BFA9F2", stroke = "#1B1A1C", className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <path d="M24 2l5 13 14 1-10 9 4 14-13-8-13 8 4-14-10-9 14-1 5-13Z" fill={fill} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}

export function Sparkle({ size = 44, fill = "#FF8C5A", stroke = "#1B1A1C", className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 46 46" fill="none" className={className} aria-hidden>
      <path d="M23 0c2 13 8 20 23 23-15 3-21 10-23 23-2-13-8-20-23-23C15 20 21 13 23 0Z" fill={fill} stroke={stroke} strokeWidth="2" />
    </svg>
  );
}

export function Triangle({ size = 40, fill = "#F6C445", stroke = "#1B1A1C", className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className} aria-hidden>
      <path d="M4 36 20 6l16 30H4Z" fill={fill} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}

export function Squiggle({ width = 60, stroke = "#FF8C5A", className = "" }) {
  return (
    <svg width={width} height={width * 0.5} viewBox="0 0 60 30" fill="none" className={className} aria-hidden>
      <path d="M2 22c10-22 22-22 28 0M30 8c6 22 18 22 28 0" stroke={stroke} strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Burst({ size = 70, fill = "#FF8C5A", className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 50 50" fill="none" className={className} aria-hidden>
      <path d="M25 2l6 14 15 1-11 10 4 15-14-8-14 8 4-15L9 17l15-1 1-14Z" fill={fill} />
    </svg>
  );
}
