import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import { importX } from 'eslint-plugin-import-x'
import globals from 'globals'
import tsEslint from 'typescript-eslint'

// eslint-disable-next-line import-x/no-default-export
export default defineConfig(
  globalIgnores(['.tmp/', 'dist/']),
  // JavaScript and TypeScript base configuration
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
    plugins: { 'import-x': importX },
    extends: [js.configs.recommended],
    languageOptions: { ecmaVersion: 2026, globals: globals.node },
    rules: {
      // Rules to avoid potential bugs and unintended behavior
      'no-alert': 'error',
      'no-console': 'error',
      'no-param-reassign': 'error',
      'no-shadow': ['error', { builtinGlobals: true }],
      'no-var': 'error',
      // Readability and maintainability rules
      complexity: 'warn',
      'max-depth': 'warn',
      'import-x/no-default-export': 'error',
      // Rules to disallow JavaScript obsoleted syntax and API
      'prefer-rest-params': 'error',
      'prefer-spread': 'error',
      // Style rules, can be removed based on personal preference
      'import-x/order': [
        'error',
        {
          alphabetize: { order: 'asc', orderImportKind: 'asc', caseInsensitive: true },
          'newlines-between': 'always',
        },
      ],
      'sort-imports': ['error', { ignoreDeclarationSort: true }],
    },
  },
  // JavaScript base configuration
  {
    files: ['**/*.{js,mjs,cjs}'],
    rules: {
      // Readability and maintainability rules
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },
  // TypeScript base configuration
  {
    files: ['**/*.{ts,mts,cts}'],
    extends: [tsEslint.configs.recommendedTypeChecked],
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } },
    rules: {
      // Rules to avoid potential bugs and unintended behavior
      '@typescript-eslint/explicit-function-return-type': 'error',
      '@typescript-eslint/no-shadow': ['error', { builtinGlobals: true }],
      'no-shadow': 'off',
      // Readability and maintainability rules
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      'no-unused-vars': 'off',
    },
  },
  // Test file rule relaxations
  {
    files: ['**/*.{,e2e-}test.{js,mjs,cjs,ts,mts,cts}'],
    rules: {
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
      '@typescript-eslint/no-unused-expressions': 'off',
      '@typescript-eslint/require-await': 'off',
      '@typescript-eslint/unbound-method': 'off',
      'no-console': 'off',
      'require-yield': 'off',
    },
  },
)
