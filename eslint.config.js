import pluginAstro from 'eslint-plugin-astro';
import prettierConfig from 'eslint-config-prettier';
import tsParser from '@typescript-eslint/parser';

export default [
  ...pluginAstro.configs.recommended,
  {
    files: ['**/*.astro'],
    languageOptions: {
      parserOptions: {
        parser: tsParser,
      },
    },
    rules: {
      'no-unused-vars': 'warn',
    },
  },
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tsParser,
    },
  },
  {
    ignores: [
      '.astro/',
      'dist/',
      'node_modules/',
      'public/',
      '**/*.d.ts',
      '**/*.css',
      '**/*.json',
      '**/*.md',
      '**/*.html',
    ],
  },
  prettierConfig,
];
