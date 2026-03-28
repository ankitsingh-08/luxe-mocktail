/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#050507",
        ember: "#54111c",
        ruby: "#9f1239",
        gold: "#d4a852",
        champagne: "#f4dec0",
      },
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        body: ['"Manrope"', "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(212, 168, 82, 0.22)",
        ruby: "0 0 35px rgba(159, 18, 57, 0.35)",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top, rgba(159,18,57,0.22), transparent 30%), radial-gradient(circle at 80% 20%, rgba(212,168,82,0.15), transparent 28%), linear-gradient(180deg, rgba(5,5,7,0.88), rgba(5,5,7,1))",
      },
    },
  },
  plugins: [],
};
