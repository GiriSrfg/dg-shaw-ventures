/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      screens: {
        xs: "430px",
      },
      colors: {
        cream: "#F5EFE3",
        cream2: "#FBF7EF",
        navy: "#15243F",
        ink: "#1B1A1C",
        brandyellow: "#F6C445",
        purple: "#BFA9F2",
        purplesoft: "#D9CDFA",
        orange: "#FF8C5A",
        orangesoft: "#FFB48C",
        muted: "#6C675F",
        mutedd: "#A9A39B",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        body: ['"Hanken Grotesque"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        hard: "6px 8px 0 rgba(27,26,28,.9)",
        hardsm: "4px 4px 0 #1B1A1C",
        soft: "0 14px 40px rgba(0,0,0,.22)",
      },
      borderRadius: {
        "2.5xl": "1.4rem",
      },
      keyframes: {
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        floaty: "floaty 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
