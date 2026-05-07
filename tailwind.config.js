/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4A0404", // Deeper, richer maroon
        secondary: "#B8860B", // Dark Goldenrod for a more premium metallic feel
        "orange-accent": "#E67E22", // Saffron Orange
        accent: "#D4AF37", // Lighter gold accent
        ivory: "#FCF9F2",
        cream: "#F5F5DC",
        charcoal: "#1A1A1A",
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Outfit"', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'serif'],
        hero: ['"Cinzel Decorative"', 'serif'],
        accent: ['"Pinyon Script"', 'cursive'],
        body: ['"Marcellus"', 'serif'],
        modern: ['"Outfit"', 'sans-serif'],
      },
      letterSpacing: {
        'ultra-wide': '0.3em',
        'super-wide': '0.5em',
      },
      animation: {
        'fade-in': 'fadeIn 1.2s ease-out forwards',
        'slide-up': 'slideUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scale-in': 'scaleIn 0.8s ease-out forwards',
        'shimmer': 'shimmer 2s infinite linear',
        'scroll': 'scroll 40s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
