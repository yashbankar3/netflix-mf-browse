import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd());

    return {
        plugins: [
            react(),
            federation({
                name: 'browse_app',
                filename: 'remoteEntry.js',
                exposes: {
                    './BrowsePage': './src/pages/BrowsePage.jsx',
                    './MovieDetailPage': './src/pages/MovieDetailPage.jsx',
                    './BrowseApp': './src/App.jsx',
                },
                remotes: {
                    shared_ui: `${env.VITE_SHARED_UI_URL}/assets/remoteEntry.js`,
                    auth_app: `${env.VITE_AUTH_APP_URL}/assets/remoteEntry.js`,
                    home_app: `${env.VITE_HOME_APP_URL}/assets/remoteEntry.js`,
                    browse_app: `${env.VITE_BROWSE_APP_URL}/assets/remoteEntry.js`,
                    watch_app: `${env.VITE_WATCH_APP_URL}/assets/remoteEntry.js`,
                },
                shared: {
                    react: {
                        singleton: true,
                        requiredVersion: '^18.2.0',
                    },
                    'react-dom': {
                        singleton: true,
                        requiredVersion: '^18.2.0',
                    },
                    'react-router-dom': {
                        singleton: true,
                        requiredVersion: '^6.20.1',
                    },
                },
            }),
        ],
        build: {
             target: 'esnext',
             modulePreload: false,
             minify: 'esbuild',
             cssCodeSplit: true,
        },
        server: {
            port: 3004,
            strictPort: true,       
            cors: true,
        },
        preview: {
            port: 3004,
            strictPort: true,
            cors: true,
        },
    };
});
