import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, Plugin } from 'vite';
import { fileURLToPath } from 'url';

function phpContactDevPlugin(): Plugin {
  return {
    name: 'php-contact-dev-mock',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === '/contact.php' && req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });
          req.on('end', () => {
            res.setHeader('Content-Type', 'application/json');
            try {
              const data = JSON.parse(body || '{}');
              if (data.hp_field) {
                res.statusCode = 200;
                res.end(
                  JSON.stringify({
                    success: true,
                    message: 'Thank you. Your enquiry has been received.',
                  })
                );
                return;
              }
              const errors: Record<string, string> = {};
              if (!data.name || String(data.name).trim().length < 2) {
                errors.name = 'Please enter your full name (2 to 120 characters).';
              }
              if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email).trim())) {
                errors.email = 'Please enter a valid business email address.';
              }
              if (!data.company || String(data.company).trim().length < 2) {
                errors.company = 'Please enter your organisation name.';
              }
              if (!data.message || String(data.message).trim().length < 15) {
                errors.message =
                  'Please outline your challenge (15 to 4,000 characters).';
              }
              if (Object.keys(errors).length > 0) {
                res.statusCode = 422;
                res.end(
                  JSON.stringify({
                    success: false,
                    message: 'Please review the highlighted fields and try again.',
                    errors,
                  })
                );
                return;
              }
              res.statusCode = 200;
              res.end(
                JSON.stringify({
                  success: true,
                  message:
                    'Thank you for reaching out to Syntellum Systems. (Development preview response — live email delivery runs via contact.php on Hostinger.)',
                })
              );
            } catch {
              res.statusCode = 400;
              res.end(
                JSON.stringify({
                  success: false,
                  message: 'Invalid request payload.',
                })
              );
            }
          });
          return;
        }
        next();
      });
    },
  };
}

function dynamicSitemapPlugin(): Plugin {
  return {
    name: 'dynamic-sitemap-generator',
    async buildStart() {
      try {
        const { generateSitemap } = await import('./scripts/generate-sitemap.mjs');
        generateSitemap();
      } catch (err) {
        console.warn('Dynamic sitemap generator error:', err);
      }
    },
  };
}

const rootDir = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), phpContactDevPlugin(), dynamicSitemapPlugin()],
    resolve: {
      alias: {
        '@': rootDir,
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      allowedHosts: true as const,
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
