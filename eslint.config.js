import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import eslintConfigPrettier from 'eslint-config-prettier';

export default tseslint.config(
  { ignores: ['dist/**', 'node_modules/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat['recommended-latest'],
  reactRefresh.configs.vite,
  {
    languageOptions: {
      globals: globals.browser,
    },
  },
  // react-refresh/only-export-components: downgraded to warn — createAtoms.tsx mixes
  // styled-component helpers with component exports by design; refactor is out of scope (DX-A5)
  {
    rules: {
      'react-refresh/only-export-components': 'warn',
    },
  },
  // vite.config.js runs in Node, not the browser — add node globals to suppress no-undef
  {
    files: ['vite.config.js', 'vite.config.d.ts'],
    languageOptions: {
      globals: globals.node,
    },
  },
  eslintConfigPrettier,
);
