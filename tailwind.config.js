import formsPlugin from '@tailwindcss/forms';
// import defaultTheme from 'tailwindcss/defaultTheme'; // <-- INI BARIS YANG ERROR

// --- PERBAIKAN ---
// Menggunakan createRequire untuk mengimpor modul CommonJS (defaultTheme)
// di dalam file ES Module (.js dengan "type": "module")
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const defaultTheme = require('tailwindcss/defaultTheme');
// --- AKHIR PERBAIKAN ---


/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,css}",
  ],
  darkMode: 'class', // Menggunakan class strategy untuk dark mode
  theme: {
    extend: {
      // Definisi font keluarga kustom
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        serif: ['Playfair Display', ...defaultTheme.fontFamily.serif],
      },
      // Definisi palet warna kustom
      colors: {
        // Palet Light Mode
        primary: '#E98A5A',
        'primary-focus': '#D9774A', // Varian lebih gelap untuk hover/focus
        secondary: '#4F2A4A',
        'secondary-focus': '#3E203A',
        accent: '#6A4F4B',
        neutral: '#373A40',
        'base-100': '#FFFFFF',
        'base-200': '#FDF9F7', // Background utama halaman
        'base-300': '#F5F0ED', // Background card/hover
        info: '#3A9FBF',
        success: '#36D399',
        warning: '#FBBD23',
        danger: '#F87272',

        // Palet Dark Mode
        'dark-primary': '#F09E73',
        'dark-primary-focus': '#E98A5A',
        'dark-secondary': '#7D4F78',
        'dark-secondary-focus': '#6A4F4B',
        'dark-accent': '#9B837E',
        'dark-neutral': '#DCDCDC', // Teks utama di dark mode
        'dark-base-100': '#2A2D33', // Background card di dark mode
        'dark-base-200': '#1E2025', // Background utama di dark mode
        'dark-base-300': '#373A40', // Border/hover di dark mode
        'dark-info': '#6AC5E3',
        'dark-success': '#62E0B2',
        'dark-warning': '#FCD35B',
        'dark-danger': '#FA9292',
      },
    },
  },
  plugins: [
    // Mengaktifkan plugin @tailwindcss/forms
    formsPlugin,
  ],
}

