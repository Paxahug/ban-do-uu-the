import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import type { HtmlTagDescriptor } from 'vite';

const localPreview = 'http://127.0.0.1:8787';

function releaseOrigin() {
  const input = process.env.QUIZ_PUBLIC_ORIGIN;
  if (!input) throw new Error('Set QUIZ_PUBLIC_ORIGIN to the HTTPS origin before building a release.');
  const url = new URL(input);
  if (url.protocol !== 'https:' || url.href !== `${url.origin}/`) {
    throw new Error('QUIZ_PUBLIC_ORIGIN must be an HTTPS origin with no path, credentials, query or fragment.');
  }
  return url.origin;
}

export default defineConfig(({ mode }) => {
  const release = mode === 'release';
  const origin = release ? releaseOrigin() : localPreview;
  const canonical = `${origin}/`;
  const image = `${origin}/quiz-preview.png`;
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'quiz-share-metadata',
        transformIndexHtml(): HtmlTagDescriptor[] {
          return [
            { tag: 'link', attrs: { rel: 'canonical', href: canonical }, injectTo: 'head' },
            { tag: 'meta', attrs: { property: 'og:url', content: canonical }, injectTo: 'head' },
            { tag: 'meta', attrs: { property: 'og:image', content: image }, injectTo: 'head-prepend' },
            { tag: 'meta', attrs: { name: 'twitter:image', content: image }, injectTo: 'head' },
            ...(!release ? [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' }, injectTo: 'head' as const }] : []),
          ];
        },
      },
    ],
    publicDir: 'static',
    build: { outDir: release ? 'dist-release' : 'dist' },
    server: { proxy: { '/api': localPreview } },
  };
});
