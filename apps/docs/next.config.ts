import type { NextConfig } from 'next';

// The build is plain files in out/, served by Cloudflare; public/_redirects holds the redirects and
// public/index.html picks a language for `/`. `next dev` uses neither there, so it keeps its own.
const config: NextConfig = {
  // app/global-not-found.tsx: the root layout needs a language, so there is none for a bare 404
  experimental: { globalNotFound: true },
  ...(process.env.NODE_ENV === 'production'
    ? { output: 'export' }
    : {
        redirects: async () => [
          { source: '/', destination: '/zh-Hant', permanent: false },
          { source: '/icons', destination: '/zh-Hant/icons', permanent: false },
        ],
      }),
};
export default config;
