/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Clash Display", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        ink: "#111111",
        bone: "#f6efe4",
        carpet: "#8f1f24",
        ember: "#c93b2f",
        saffron: "#d7a846",
        pine: "#183f32",
        voltage: "#33d6ff",
        terminal: "#62ff88",
        violet: "#6d5dfc"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(51, 214, 255, 0.2)",
        redglow: "0 24px 80px rgba(143, 31, 36, 0.22)",
        soft: "0 22px 70px rgba(17, 17, 17, 0.12)"
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        marquee: "marquee 24s linear infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(-1deg)" },
          "50%": { transform: "translateY(-18px) rotate(1deg)" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        }
      }
    }
  },
  plugins: []
};
