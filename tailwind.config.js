/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A2656',
          deep: '#071C42',
          soft: '#1B3D78',
          muted: '#3B5683',
        },
        cobalt: {
          DEFAULT: '#1659A8',
          bright: '#1F6AC2',
          soft: '#3B82D1',
        },
        skydeck: {
          canvas: '#DCE9F9',
          backdrop: '#CBDDF5',
          card: '#EAF3FE',
          cardAlt: '#F3F8FF',
          tint: '#CFE3FB',
          tile: '#C7DDFB',
          wave: '#9FC4F2',
          waveSoft: '#B9D6FA',
          border: '#BFD8F7',
        },
      },
      fontFamily: {
        display: ['"Poppins"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        script: ['"Allura"', 'cursive'],
      },
      boxShadow: {
        sheet: '0 22px 50px -18px rgba(10, 38, 86, 0.16), 0 4px 16px -6px rgba(22, 89, 168, 0.10)',
        'sheet-hover': '0 28px 60px -18px rgba(10, 38, 86, 0.22), 0 8px 22px -8px rgba(22, 89, 168, 0.14)',
        tile: '0 10px 24px -10px rgba(10, 38, 86, 0.16)',
        pill: '0 12px 26px -10px rgba(22, 89, 168, 0.38)',
      },
      borderRadius: {
        sheet: '14px',
        tile: '20px',
      },
    },
  },
  plugins: [],
};
