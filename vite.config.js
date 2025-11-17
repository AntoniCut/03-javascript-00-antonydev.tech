/*
    --------------------------------------
    ----------  vite.config.js  ----------
    --------------------------------------
*/


import { defineConfig } from 'vite';
import path from 'path';


export default defineConfig({

    resolve: {
        
        alias: {
            '@': path.resolve(__dirname, './src'),
            '@app': path.resolve(__dirname, './src/app'),
            '@assets': path.resolve(__dirname, './src/assets'),
            '@components': path.resolve(__dirname, './src/components'),
            '@pages': path.resolve(__dirname, './src/pages'),
            '@plugins': path.resolve(__dirname, './src/plugins'),
            '@routes': path.resolve(__dirname, './src/routes'),
            '@scripts': path.resolve(__dirname, './src/scripts'),
            '@spa': path.resolve(__dirname, './src/spa'),
            '@styles': path.resolve(__dirname, './src/styles'),
            '@types': path.resolve(__dirname, './src/types'),
            '@utils': path.resolve(__dirname, './src/utils')
        }
    }
    
});
