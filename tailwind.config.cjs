module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte}"],
  theme: {
    extend: {
      fontFamily: {
        phudu: ['"Phudu"', "system-ui", "sans-serif"],
      },
      colors: {
        laund: {
          yellow: "#FFD633",
          green: "#003A34",
          teal: "#0C7C59",
          text: "#10222B",
        },
      },
      keyframes: {
        towelOut: {
          "0%": {
            transform: "translate(-50%, -50%) scale(0.4)",
            opacity: "0",
          },
          "60%": {
            opacity: "1",
          },
          "100%": {
            transform: "translate(0, 0) scale(1)",
            opacity: "1",
          },
        },
      },
      animation: {
        towelOut: "towelOut 800ms ease-out forwards",
      },
    },
  },
  plugins: [],
};
