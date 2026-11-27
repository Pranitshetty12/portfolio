import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { portfolio } from './src/data/portfolio.ts';

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/**
 * Fills the {{TOKENS}} in index.html (title, description, author) from
 * src/data/portfolio.ts, so content lives in one place. Canonical and og:url
 * tags are only added once seo.siteUrl is set — no invented domain.
 */
function portfolioHtml(): Plugin {
  const siteUrl = portfolio.seo.siteUrl?.trim() ?? '';
  const tokens: Record<string, string> = {
    NAME: `${portfolio.firstName} ${portfolio.lastName}`,
    SEO_TITLE: portfolio.seo.title,
    SEO_DESCRIPTION: portfolio.seo.description,
    EMAIL: portfolio.email,
  };

  return {
    name: 'portfolio-html',
    transformIndexHtml(html) {
      const filled = html.replace(/\{\{(\w+)\}\}/g, (match, key: string) =>
        key in tokens ? escapeHtml(tokens[key]) : match,
      );
      const urlTags = siteUrl
        ? `<link rel="canonical" href="${escapeHtml(siteUrl)}" />\n    <meta property="og:url" content="${escapeHtml(siteUrl)}" />`
        : '';
      return filled.replace('<!-- SITE_URL_TAGS -->', urlTags);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), portfolioHtml()],
});
