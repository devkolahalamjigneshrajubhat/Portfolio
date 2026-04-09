/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      colors: {
        // Dark Authority Palette
        background: '#0A0A0B',
        surface: '#131316',
        surfaceHighlight: '#1E1F24',
        border: '#2C2D35',
        textPrimary: '#FAFAFA',
        textSecondary: '#A1A1AA',
        // High-contrast accent for CTAs (Cyber Cyan)
        accent: '#00F0FF',
        accentHover: '#00D1DF',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'noise': "url('https://grainy-gradients.vercel.app/noise.svg')" // Using an external subtle noise or will replace with CSS
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 240, 255, 0.15)',
        'glow-strong': '0 0 30px rgba(0, 240, 255, 0.4)',
      }
    },
  },
  plugins: [],
}
