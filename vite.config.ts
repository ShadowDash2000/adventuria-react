import { defineConfig } from 'vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import babel from '@rolldown/plugin-babel';

// https://vite.dev/config/
export default defineConfig(() => {
    return {
        plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
        resolve: {
            tsconfigPaths: true,
            alias: [
                { find: '@', replacement: resolve(import.meta.dirname, 'src') },
                { find: '@context', replacement: resolve(import.meta.dirname, 'src', 'context') },
                { find: '@pages', replacement: resolve(import.meta.dirname, 'src', 'pages') },
                { find: '@shared', replacement: resolve(import.meta.dirname, 'src', 'shared') },
                {
                    find: '@ui',
                    replacement: resolve(import.meta.dirname, 'src', 'components', 'ui'),
                },
                { find: '@public', replacement: resolve(import.meta.dirname, './public') },
                {
                    find: '@components',
                    replacement: resolve(import.meta.dirname, 'src', 'components'),
                },
                {
                    find: '@theme',
                    replacement: resolve(import.meta.dirname, 'src', 'theme', 'recipes'),
                },
            ],
        },
    };
});
