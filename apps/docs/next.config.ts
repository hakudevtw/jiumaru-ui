import type { NextConfig } from 'next';

const config: NextConfig = {
  redirects: async () => [
    { source: '/', destination: '/zh-Hant', permanent: false },
    { source: '/icons', destination: '/zh-Hant/icons', permanent: false },
  ],
};
export default config;
