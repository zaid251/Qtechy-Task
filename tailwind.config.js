/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "custom-bg-gray": "#2A3F58",
        "primary": "#582066",
        "Neutral-50": "#121417",
        "bt-hover": "#803294ff",
        "bg-light": "#F4EFF6",
        "card-bg": "#FAF9FF",
        "page-bg": "#F5F6FA",
        "optional-1": "#5C7E8E",
        "yellow-1": "#FBBC05",
        "grey-1": "#363C46",
        "green-1": "#00B69B",
        "reviewbar-bg": "#F7EAE2",
        "secondary": "#5A6475",
        "grey_button": "#EEEFEF",
        customGray: "#F8F6F5",
        "optional-2": "#85AAB9",
        "primary-green": "#98C7D6",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        manrope: ["Manrope", "sans-serif"]
      },
   fontSize: {
        xs: ["10px", { lineHeight: "18px" }],
        sm: ["12px", { lineHeight: "20px" }],
        base: ["14px", { lineHeight: "24px" }],
        lg: ["14px", { lineHeight: "28px" }],
        xl: ["16px", { lineHeight: "30px" }],
        "2xl": ["24px", { lineHeight: "32px" }],
        "3xl": ["30px", { lineHeight: "36px" }],
        "4xl": ["36px", { lineHeight: "40px" }],
        "5xl": ["48px", { lineHeight: "48px" }],
        "6xl": ["60px", { lineHeight: "50px"}]
      },
  },
    screens: {
      xs: "475px", // Example for extra small screens
      sm: "640px",
      md: "768px",
      // 'custom-lg': '960px',
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
  
  },
  plugins: [require("@tailwindcss/line-clamp")],
};
