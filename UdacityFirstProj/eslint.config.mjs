// eslint.config.mjs — ESLint v9 flat config

import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintConfigPrettier from 'eslint-config-prettier';
import globals from 'globals';

export default [
  // Replaces .eslintignore
  {
    ignores: ['build/**', 'node_modules/**', 'public/**', 'eslint.config.*'],
  },

  // JS recommended rules
  js.configs.recommended,

  // TypeScript rules (non type-aware = beginner friendly)
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tseslint.parser,
      // Make Node globals available in TS files (process, __dirname, require, module, console)
      globals: {
        ...globals.node,
      },
    },
    // Non-type-aware recommended TS rules
    ...tseslint.configs.recommended[0],
    rules: {
      // TS projects should disable core no-undef (TS does this job)
      'no-undef': 'off',
      // keep it beginner-friendly
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },

  // Tests: Jasmine globals for describe/it/expect
  {
    files: ['spec/**/*.ts'],
    languageOptions: {
      globals: {
        ...globals.jasmine,
        ...globals.node,
      },
    },
  },

  // Avoid conflicts with Prettier formatting
  eslintConfigPrettier,
];
