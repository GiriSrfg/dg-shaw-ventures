// Innovative interlocking D&G monogram: navy "D" + orange "G" ring inside a rounded badge.
export default function Logo({ size = 36, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-label="D&G Shaw Ventures"
    >
      <rect x="2" y="2" width="36" height="36" rx="11" fill="#F6C445" stroke="#1B1A1C" strokeWidth="2.4" />
      <path
        d="M11 12.5V27.5M11 12.5h3.4a7.5 7.5 0 0 1 0 15H11"
        stroke="#15243F"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="27.6" cy="20" r="6" fill="none" stroke="#FF8C5A" strokeWidth="3" />
      <path d="M27.6 20H31.4" stroke="#FF8C5A" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
