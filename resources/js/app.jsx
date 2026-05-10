import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { ChakraProvider } from '@chakra-ui/react';
import theme from './lib/theme';

const pages = import.meta.glob('./pages/**/*.jsx');

createInertiaApp({
  resolve: (name) => {
    // Normalize various forms of page names coming from server
    // Examples we handle: 'Quran', 'Quran.jsx', 'MyLabbaik/Rituals', './pages/Quran.jsx'
    let pagePath = name;
    if (!pagePath.startsWith('./pages/')) {
      pagePath = `./pages/${pagePath}`;
    }
    if (!pagePath.endsWith('.jsx')) {
      pagePath = `${pagePath}.jsx`;
    }

    console.log(`[Inertia] Resolving page: ${name} -> ${pagePath}`);
    
    if (!pages[pagePath]) {
      console.error(`[Inertia] Page not found in glob! Available pages:`, Object.keys(pages));
    }

    return resolvePageComponent(pagePath, pages);
  },
  setup({ el, App, props }) {
    createRoot(el).render(
      <ChakraProvider theme={theme}>
        <App {...props} />
      </ChakraProvider>
    );
  },
});
