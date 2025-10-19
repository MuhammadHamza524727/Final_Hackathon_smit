// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        medicalBlue: "#007BFF",
        tealGreen: "#00BFA6",
        darkText: "#1E293B",
        grayLight: "#F8FAFC",
      },
    },
  },
  plugins: [],
};
