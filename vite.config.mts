import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    plugins: [react()],
    // The only variable the browser may see. Anything listed here is public.
    envPrefix: 'REACT_APP_BASE_URL',
    server: { port: 3000 },
    build: {
        outDir: 'build',
        // Same folders as before, so hosting steps that look for them keep working.
        rolldownOptions: {
            output: {
                entryFileNames: 'static/js/[name].[hash].js',
                chunkFileNames: 'static/js/[name].[hash].js',
                assetFileNames: 'static/[ext]/[name].[hash][extname]'
            }
        }
    },
    test: {
        environment: 'jsdom',
        setupFiles: './src/setupTests.ts',
        coverage: {
            include: ['src/**/*.{ts,tsx}'],
            exclude: ['src/**/*.d.ts', 'src/index.tsx', 'src/setupTests.ts', 'src/__tests__/**'],
            reporter: ['text-summary'],
            thresholds: { statements: 98, branches: 95, functions: 98, lines: 98 }
        }
    }
});
