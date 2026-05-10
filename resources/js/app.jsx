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

    // DEBUG: Log all available pages to see what Vite sees
    console.log(`[Inertia] Available pages in glob:`, Object.keys(pages));
    console.log(`[Inertia] Attempting to resolve: ${pagePath}`);
    
    const keys = Object.keys(pages);
    let page = pages[pagePath];
    
    // Fallback lookups if exact match fails
    if (!page) {
      const normalizedPath = pagePath.replace(/^\.\//, ''); // remove ./
      const variants = [
        normalizedPath,
        `/${normalizedPath}`,
        `resources/js/${normalizedPath}`,
        `./${normalizedPath}`,
      ];
      
      for (const variant of variants) {
        if (pages[variant]) {
          pagePath = variant;
          page = pages[variant];
          break;
        }
      }
    }

    if (!page) {
      console.error(`[Inertia] Page not found: ${pagePath}`);
      console.error(`[Inertia] Available sample keys:`, keys.slice(0, 10));
      // Try to find a partial match
      const suggestions = keys.filter(k => k.toLowerCase().includes(name.toLowerCase()));
      if (suggestions.length > 0) {
          console.error(`[Inertia] Did you mean one of these?`, suggestions);
      }
      throw new Error(`Page not found: ${pagePath}. Checked variants. Found ${keys.length} pages in glob.`);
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
