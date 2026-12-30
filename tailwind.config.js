/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0d1014",
        panel: "#151a20",
        line: "#323a45",
        body: "#d3d8df",
        muted: "#9ba5b3",
        accent: "#ffb629",
        linkedin: { DEFAULT: "#0a66c2", hover: "#0b57a4" },
      },
    },
  },
  plugins: [],
};
