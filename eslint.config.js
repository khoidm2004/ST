import js from '@eslint/js'
import globals from 'globals'

/**
 * Lint tests + project config only.
 * src/ is the abandoned SUT — report defects via tests, do not gate CI on library style.
 */
export default [
  {
    ignores: [
      'src/**',
      'coverage/**',
      'node_modules/**',
      'documentation/**',
    ],
  },
  js.configs.recommended,
  {
    files: ['tests/**/*.js', 'jest.config.js', 'eslint.config.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.jest,
      },
    },
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },
]
