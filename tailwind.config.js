/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(220, 15%, 8%)",
        foreground: "hsl(0, 0%, 95%)",
        card: "hsl(220, 15%, 12%)",
        "card-foreground": "hsl(0, 0%, 95%)",
        popover: "hsl(220, 15%, 12%)",
        "popover-foreground": "hsl(0, 0%, 95%)",
        primary: "hsl(220, 70%, 50%)",
        "primary-foreground": "hsl(0, 0%, 95%)",
        secondary: "hsl(220, 15%, 15%)",
        "secondary-foreground": "hsl(0, 0%, 95%)",
        muted: "hsl(220, 15%, 15%)",
        "muted-foreground": "hsl(0, 0%, 70%)",
        accent: "hsl(170, 60%, 45%)",
        "accent-foreground": "hsl(220, 15%, 8%)",
        destructive: "hsl(0, 62%, 50%)",
        "destructive-foreground": "hsl(0, 0%, 95%)",
        border: "hsl(220, 15%, 20%)",
        input: "hsl(220, 15%, 15%)",
        ring: "hsl(220, 70%, 50%)",
      },
      borderRadius: {
        lg: "12px",
        md: "8px",
        sm: "4px",
        xl: "24px",
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.1)',
        'focus': '0 0 0 4px hsla(220, 70%, 50%, 0.5)',
      },
      animation: {
        "fade-in": "fadeIn 200ms ease-out",
        "slide-up": "slideUp 200ms ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}