import { transformWithOxc } from 'vite';
import { defineConfig } from 'vitest/config';

// Most source files are .js with JSX in them, which Vite does not parse as JSX.
const jsxInJs = {
  name: 'jsx-in-js',
  enforce: 'pre',
  transform(code, id) {
    if (!/\/src\/.*\.js$/.test(id)) {
      return null;
    }
    return transformWithOxc(code, id, {
      lang: 'jsx',
      jsx: { runtime: 'automatic' },
    });
  },
};

export default defineConfig({
  plugins: [jsxInJs],
  oxc: {
    jsx: { runtime: 'automatic' },
  },
  define: {
    __SERVER__: false,
  },
  test: {
    environment: 'jsdom',
  },
});
