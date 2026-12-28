import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'standalone',
  assetPrefix: '',
  // experimental: {
  //   turbo: {
  //     // useSwcCss: true,
  //     rules: {
  //       '*.wgsl': {
  //         loaders: ['raw-loader'],
  //         as: '*.js',
  //       },
  //     },
  //   },
  // },
};

export default nextConfig;
