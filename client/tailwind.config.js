export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui"] },
      colors: { ink: "#0B1220", primary: "#2563EB", skyblue: "#3B82F6" },
      boxShadow: {
        soft: "0 18px 60px rgba(15, 23, 42, 0.10)",
        glass: "0 20px 80px rgba(37, 99, 235, 0.14)"
      },
      borderRadius: { "2xl": "1.25rem", "3xl": "1.5rem" }
    }
  },
  plugins: []
};
