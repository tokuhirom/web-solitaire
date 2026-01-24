import { defineConfig } from 'vite';
import { execSync } from 'child_process';

// Get git commit hash
const getGitHash = () => {
  try {
    return execSync('git rev-parse --short HEAD').toString().trim();
  } catch (e) {
    return 'dev';
  }
};

// Get build timestamp
const getBuildTimestamp = () => {
  const now = new Date();
  return now.toISOString();
};

export default defineConfig({
  base: '/web-solitaire/',
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  server: {
    port: 3000,
    open: true,
  },
  define: {
    __COMMIT_HASH__: JSON.stringify(getGitHash()),
    __BUILD_TIMESTAMP__: JSON.stringify(getBuildTimestamp()),
  },
});
