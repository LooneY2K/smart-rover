import type { NextConfig } from 'next';

const config: NextConfig = {
  // transpilePackages is NOT needed here.
  // - Turbopack (dev): handles ESM natively; adding packages here creates a
  //   separate module scope that breaks the React singleton and causes
  //   "ReactCurrentOwner undefined" from react-reconciler.
  // - Webpack (next build / Vercel): Next.js 15 supports ESM imports natively,
  //   three / @react-three/fiber / @react-three/drei all ship CJS+ESM and
  //   work without explicit transpilation.
};

export default config;
