import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Plus Jakarta Sans', ...defaultTheme.fontFamily.sans],
                display: ['"Fraunces"', 'serif'],
            },
            fontSize: {
                // ukuran teks dinaikkan untuk keramahan generasi boomer
                base: ['17px', '1.65'],
                lg: ['19px', '1.6'],
                xl: ['22px', '1.5'],
                '2xl': ['26px', '1.4'],
                '3xl': ['32px', '1.3'],
                '4xl': ['40px', '1.2'],
            },
            colors: {
                brand: {
                    50:  '#fff8ec',
                    100: '#ffecc8',
                    200: '#ffd88c',
                    300: '#ffbd50',
                    400: '#ffa227',
                    500: '#f9820a',
                    600: '#dd5d05',
                    700: '#b73f08',
                    800: '#94310e',
                    900: '#7a2a0f',
                    950: '#461304',
                },
                ink: {
                    50:  '#f6f7f9',
                    100: '#eceef2',
                    200: '#d5d9e2',
                    300: '#b0b8c8',
                    400: '#8591a9',
                    500: '#67738e',
                    600: '#525c75',
                    700: '#434b5f',
                    800: '#3a4151',
                    900: '#2c3142',
                    950: '#1b1e2a',
                },
            },
            boxShadow: {
                soft: '0 4px 16px -4px rgba(28, 40, 64, 0.08), 0 2px 6px -2px rgba(28,40,64,0.04)',
                pop:  '0 12px 32px -8px rgba(28, 40, 64, 0.18), 0 4px 12px -4px rgba(28,40,64,0.08)',
            },
        },
    },
    plugins: [forms],
};
