import path, {resolve} from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'index.html'),
          about: resolve(__dirname, 'about.html'),
          whyAreWe: resolve(__dirname, 'why-are-we.html'),
          academics: resolve(__dirname, 'academics.html'),
          classes: resolve(__dirname, 'classes.html'),
          activities: resolve(__dirname, 'activities.html'),
          admissions: resolve(__dirname, 'admissions.html'),
          admissionForm: resolve(__dirname, 'admission-form.html'),
          gallery: resolve(__dirname, 'gallery.html'),
          news: resolve(__dirname, 'news.html'),
          contact: resolve(__dirname, 'contact.html'),
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
