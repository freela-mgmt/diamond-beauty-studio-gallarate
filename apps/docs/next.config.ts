import path from 'node:path';
import type { NextConfig } from 'next';
import config from './config/default.json';
const nextConfig: NextConfig = { output: 'export', outputFileTracingRoot: path.resolve(process.cwd(), '../..'), experimental: { cpus: 1, webpackBuildWorker: false }, trailingSlash: true, basePath: config.basePath, images: { unoptimized: true }, transpilePackages: ['@diamond/core','@diamond/design-system'], typescript: { tsconfigPath: 'tsconfig.json' } };
export default nextConfig;
