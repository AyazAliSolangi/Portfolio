// ESLint configuration with TypeScript, React, accessibility, and Prettier integration

import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist'] }, // Ignore build directory

  {
    // Base configurations and plugin recommendations
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      'plugin:jsx-a11y/recommended', // Accessibility
      'plugin:prettier/recommended', // Integrates Prettier
    ],

    files: ['**/*.{ts,tsx}'], // Target TypeScript React files

    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },

    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      prettier: {}, // Prettier plugin for formatting checks
    },

    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      '@typescript-eslint/explicit-module-boundary-types': 'warn',
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-eval': 'error',
      'react/jsx-no-target-blank': 'error',
      'prettier/prettier': 'warn', // Warn if code doesn't follow Prettier format
    },
  },
);
