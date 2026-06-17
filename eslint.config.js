import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import importPlugin from 'eslint-plugin-import';
import markdownPlugin from '@eslint/markdown';
import wcPlugin from 'eslint-plugin-wc';
import litPlugin from 'eslint-plugin-lit';
import storybookPlugin from 'eslint-plugin-storybook';
import * as mdx from 'eslint-plugin-mdx';
import prettierConfig from 'eslint-config-prettier';
import globals from 'globals';

export default [
  // Base config for all files
  {
    ignores: [
      '.cache/**',
      '.storybook/**',
      '.storybook-html/**',
      '.storybook-react/**',
      'cdn/**',
      'dist/**',
      'results/**',
      'node_modules/**',
      'wiki/**',
      '**/dist/**',
      '**/*.d.ts',
      'public/**',
      'storybook-static*/**',
    ],
  },

  // Recommended configs
  js.configs.recommended,
  ...tseslint.configs.recommended,
  prettierConfig,

  // Main JavaScript/TypeScript config
  {
    files: ['**/*.js', '**/*.ts', '**/*.mjs', '**/*.cjs'],
    plugins: {
      import: importPlugin,
      markdown: markdownPlugin,
      wc: wcPlugin,
      lit: litPlugin,
      storybook: storybookPlugin,
    },
    languageOptions: {
      parser: tseslint.parser,
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.amd,
        ...globals.node,
      },
    },
    settings: {
      'mdx/code-blocks': true,
    },
    rules: {
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index', 'object', 'type'],
        },
      ],
      'import/newline-after-import': 'error',
      'sort-imports': [
        'error',
        {
          ignoreCase: true,
          ignoreDeclarationSort: true,
        },
      ],
      'comma-dangle': 'off',
      'no-prototype-builtins': 'off',
      'no-fallthrough': 'off',
      'no-unexpected-multiline': 'off',
      'no-extra-boolean-cast': 'off',
      'lines-between-class-members': 'off',
      'lit/binding-positions': 'off',
      'lit/no-invalid-html': 'off',
    },
  },

  // Test files - disable no-unused-expressions for Chai assertions
  {
    files: ['**/*.test-harness.ts'],
    rules: {
      '@typescript-eslint/no-unused-expressions': 'off',
    },
  },
  // TypeScript-specific config
  {
    files: ['**/*.ts'],
    plugins: {
      '@typescript-eslint': tseslint.plugin,
    },
    rules: {
      '@typescript-eslint/member-ordering': 'error',
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/camelcase': 'off',
      '@typescript-eslint/no-inferrable-types': 'off',
      '@typescript-eslint/no-unused-vars': ['warn', { args: 'none' }],
      '@typescript-eslint/no-use-before-define': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/typedef': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-empty-interface': [
        'error',
        {
          allowSingleExtends: true,
        },
      ],
      '@typescript-eslint/naming-convention': [
        'error',
        {
          selector: 'typeLike',
          format: ['UPPER_CASE', 'camelCase', 'PascalCase'],
          leadingUnderscore: 'allow',
        },
      ],
      '@/lines-between-class-members': ['warn', 'always', { exceptAfterSingleLine: true }],
      '@typescript-eslint/explicit-member-accessibility': 'error',
    },
  },

  // Markdown code blocks
  {
    files: ['**/*.md/*.js', '**/*.md/*.ts'],
    rules: {
      '@typescript-eslint/no-unused-vars': 'off',
    },
  },

  // MDX files
  {
    files: ['**/*.mdx'],
    plugins: {
      ...mdx.flat,
    },
    ...mdx.flatCodeBlocks,
    rules: {
      ...mdx.flatCodeBlocks.rules,
      'no-unused-vars': 'off',
    },
  },
];
