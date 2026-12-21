module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        pixel: ['"Silkscreen"', '"JetBrains Mono"', 'monospace'],
        handwriting: ['"Caveat"', 'cursive'],
        code: ['"JetBrains Mono"', 'monospace'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: 'var(--color-primary)',
        accent: 'var(--color-accent)',
        card: 'var(--card)',
        coding: {
          bg: '#0b0f19',
          surface: '#111726',
          border: '#1f293d',
          gutter: '#161f33',
          line: '#334155',
          cyan: '#38bdf8',
          amber: '#fbbf24',
          green: '#4ade80',
          pink: '#f472b6',
          purple: '#c084fc',
        },
        sticker: {
          yellow: '#fef08a',
          orange: '#fed7aa',
          mint: '#a7f3d0',
          pink: '#fbcfe8',
          blue: '#bae6fd',
          purple: '#e9d5ff',
          coral: '#fecdd3'
        },
        skills: {
          react: '#61DBFB',
          reactBg: '#102130',
          javascript: '#F7DF1E',
          javascriptBg: '#2b2a2a',
          python: '#3776AB',
          pythonBg: '#0f172a',
          git: '#F05032',
          gitBg: '#111827',
          django: '#092E20',
          djangoBg: '#e6f4ef',
          figma: '#F24E1E',
          figmaBg: '#fff7f5',
          photoshop: '#31A8FF',
          photoshopBg: '#071430',
          illustrator: '#FF9A00',
          illustratorBg: '#2a1b00'
        }
      },
      boxShadow: {
        soft: '0 6px 18px rgba(2,6,23,0.5)',
        polaroid: '0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.4)',
        sticker: '2px 4px 10px rgba(0,0,0,0.25)',
        glowCyan: '0 0 25px rgba(56, 189, 248, 0.25)',
        glowAmber: '0 0 25px rgba(251, 191, 36, 0.25)',
      }
    },
  },
  plugins: [],
}
