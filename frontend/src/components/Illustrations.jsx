// Hand-drawn style illustrations (line-art + accent fills) for services, stories and the hero.

const S = { stroke: "#1B1A1C" };

export function ServiceIcon({ name, size = 64 }) {
  const p = { width: size, height: size, viewBox: "0 0 64 64", fill: "none" };
  switch (name) {
    case "finance":
      return (
        <svg {...p} aria-hidden>
          <path d="M10 50V34M24 50V20M38 50V40M52 50V26M10 50h44" {...S} strokeWidth="3" strokeLinecap="round" />
          <path d="M10 28l14-10 14 8 18-14" stroke="#FF8C5A" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "realestate":
      return (
        <svg {...p} aria-hidden>
          <path d="M12 54V28L32 12l20 16v26Z" fill="#fff" {...S} strokeWidth="3" strokeLinejoin="round" />
          <rect x="27" y="38" width="10" height="16" fill="#1B1A1C" />
          <path d="M24 20l8-6 8 6" {...S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "education":
      return (
        <svg {...p} aria-hidden>
          <path d="M8 26 32 14l24 12-24 12L8 26Z" fill="#fff" {...S} strokeWidth="3" strokeLinejoin="round" />
          <path d="M20 32v12c0 5 24 5 24 0V32" {...S} strokeWidth="3" />
          <path d="M56 26v14" {...S} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "web":
      return (
        <svg {...p} aria-hidden>
          <rect x="8" y="14" width="48" height="34" rx="6" fill="#fff" {...S} strokeWidth="3" />
          <path d="M8 24h48" {...S} strokeWidth="3" />
          <circle cx="15" cy="19" r="1.6" fill="#1B1A1C" />
          <path d="M22 38l-5-5 5-5M42 38l5-5-5-5M34 30l-4 11" stroke="#FF8C5A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "marketing":
    default:
      return (
        <svg {...p} aria-hidden>
          <path d="M14 38V26l22-10v32L14 38Z" fill="#fff" {...S} strokeWidth="3" strokeLinejoin="round" />
          <path d="M36 22c8 1 8 15 0 16" {...S} strokeWidth="3" strokeLinecap="round" />
          <path d="M18 38v8c0 3 6 3 7 0v-6" {...S} strokeWidth="3" strokeLinecap="round" />
          <path d="M48 16l4-4M50 24h6M48 32l4 4" stroke="#FF8C5A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
}

export function StoryArt({ name, size = 86 }) {
  const p = { width: size, height: size, viewBox: "0 0 70 70", fill: "none" };
  switch (name) {
    case "web":
      return (
        <svg {...p} aria-hidden>
          <rect x="8" y="14" width="54" height="38" rx="6" fill="#fff" {...S} strokeWidth="2.6" />
          <path d="M16 24h26M16 32h34M16 40h20" {...S} strokeWidth="2.6" strokeLinecap="round" />
          <rect x="26" y="56" width="18" height="6" rx="3" fill="#1B1A1C" />
        </svg>
      );
    case "chart":
      return (
        <svg {...p} aria-hidden>
          <path d="M14 50V30M30 50V18M46 50V36M14 50h44" {...S} strokeWidth="3" strokeLinecap="round" />
          <path d="M14 24l16-8 14 8 12-12" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "cap":
      return (
        <svg {...p} aria-hidden>
          <path d="M10 26 35 14l25 12-25 12L10 26Z" fill="#fff" {...S} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M22 32v12c0 4 26 4 26 0V32" {...S} strokeWidth="2.6" />
          <path d="M60 26v14" {...S} strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case "house":
      return (
        <svg {...p} aria-hidden>
          <path d="M14 52V30l21-14 21 14v22Z" fill="#fff" {...S} strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="30" y="38" width="10" height="14" fill="#1B1A1C" />
          <path d="M28 22l7-6 7 6" {...S} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "person":
    default:
      return (
        <svg {...p} aria-hidden>
          <circle cx="35" cy="30" r="12" fill="#fff" {...S} strokeWidth="2.6" />
          <path d="M16 58c0-11 8-17 19-17s19 6 19 17" fill="#fff" {...S} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M50 16l4 4M54 12c.6 4 2 6 6 6-4 .6-6 2-6 6-.6-4-2-6-6-6 4-.6 6-2 6-6Z" fill="#1B1A1C" />
        </svg>
      );
  }
}

// Big hero scene: city skyline (real estate) + rising chart (finance) + upward spark + coin.
export function HeroArt() {
  return (
    <svg viewBox="0 0 460 470" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M60 70c-10-1-10 9 0 9h22c8 0 8-9 0-9" {...S} strokeWidth="2" fill="none" />
      <path d="M392 56c-9-1-9 8 0 8h18c7 0 7-8 0-8" {...S} strokeWidth="2" fill="none" />
      <path d="M40 150c6-6 12-6 18 0M58 150c6-6 12-6 18 0" {...S} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M410 200c6-6 12-6 18 0M428 200c6-6 12-6 18 0" {...S} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M150 120c70-26 210-20 250 60s4 200-86 236-220 24-272-56S60 150 150 120Z" fill="#FBF7EF" {...S} strokeWidth="2.2" />
      <rect x="96" y="300" width="58" height="120" rx="6" fill="#fff" {...S} strokeWidth="2.6" />
      <rect x="150" y="262" width="62" height="158" rx="6" fill="#BFA9F2" {...S} strokeWidth="2.6" />
      <rect x="300" y="288" width="62" height="132" rx="6" fill="#fff" {...S} strokeWidth="2.6" />
      <g {...S} strokeWidth="2">
        <path d="M108 318h12M134 318h8M108 338h12M134 338h8M108 358h12M134 358h8M108 378h12M134 378h8" />
        <path d="M162 282h14M190 282h10M162 304h14M190 304h10M162 326h14M190 326h10M162 348h14M190 348h10M162 370h14M190 370h10" />
        <path d="M312 306h12M338 306h10M312 328h12M338 328h10M312 350h12M338 350h10M312 372h12M338 372h10" />
      </g>
      <path d="M232 392V300M232 392h70" {...S} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M240 372l20-22 18 12 26-44" stroke="#FF8C5A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M298 318h12v12" stroke="#FF8C5A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="300" cy="180" r="46" fill="#F6C445" {...S} strokeWidth="2.6" />
      <path d="M300 204V158M283 174l17-18 17 18" {...S} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="150" cy="196" r="34" fill="#fff" {...S} strokeWidth="2.6" />
      <circle cx="150" cy="196" r="23" fill="none" {...S} strokeWidth="2" />
      <path d="M150 182v28M143 189h11a5 5 0 0 1 0 10h-8a5 5 0 0 0 0 10h12" {...S} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M372 132c1 9 5 13 14 14-9 1-13 5-14 14-1-9-5-13-14-14 9-1 13-5 14-14Z" fill="#FF8C5A" {...S} strokeWidth="1.6" />
      <circle cx="96" cy="250" r="8" fill="#BFA9F2" {...S} strokeWidth="2" />
    </svg>
  );
}
