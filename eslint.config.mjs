import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import importX from 'eslint-plugin-import-x'
import perfectionistPlugin from 'eslint-plugin-perfectionist'
import prettierConfig from 'eslint-config-prettier'
import prettierPlugin from 'eslint-plugin-prettier'
import reactPlugin from 'eslint-plugin-react'

const eslintConfig = defineConfig([
    ...nextVitals,
    ...nextTs,
    prettierConfig,
    globalIgnores([
        '.next/**',
        'out/**',
        'build/**',
        'next-env.d.ts',
        'src/app/(payload)/**',
        'src/payload-types.ts',
        'src/migrations/**',
    ]),
    {
        // Every TypeScript file in the repo: app code, scripts, root config and
        // tests, and the email relay Worker.
        files: ['**/*.{ts,tsx,mts}'],
        plugins: {
            'import-x': importX,
            'perfectionist': perfectionistPlugin,
            'prettier': prettierPlugin,
            'react': reactPlugin,
        },
        rules: {
            'prettier/prettier': 'error',
            // The core rule misreads parameter names in type signatures as
            // unused variables; the typescript-eslint rule understands them.
            'no-unused-vars': 'off',
            '@typescript-eslint/no-unused-vars': 'error',
            'no-console': ['warn', { allow: ['error'] }],
            '@typescript-eslint/consistent-type-imports': 'error',
            '@typescript-eslint/no-empty-object-type': 'off',
            '@typescript-eslint/no-unused-expressions': 'off',
            'import-x/order': [
                'error',
                {
                    'groups': [
                        'builtin',
                        'external',
                        'internal',
                        'parent',
                        'sibling',
                        'index',
                    ],
                    'pathGroups': [
                        {
                            pattern: 'react',
                            group: 'external',
                            position: 'before',
                        },
                        {
                            pattern: 'react-*',
                            group: 'external',
                            position: 'before',
                        },
                        {
                            pattern: 'next',
                            group: 'external',
                            position: 'before',
                        },
                        {
                            pattern: 'next/**',
                            group: 'external',
                            position: 'before',
                        },
                        {
                            pattern: '@/**',
                            group: 'internal',
                            position: 'after',
                        },
                    ],
                    'pathGroupsExcludedImportTypes': ['react'],
                    'newlines-between': 'always',
                    'alphabetize': { order: 'asc', caseInsensitive: true },
                },
            ],
            'perfectionist/sort-interfaces': [
                'error',
                {
                    customGroups: [
                        {
                            elementNamePattern: '^(id|uuid)$',
                            groupName: 'identity',
                        },
                        {
                            elementNamePattern: '^on[A-Z]',
                            groupName: 'callbacks',
                        },
                    ],
                    groups: ['identity', 'unknown', 'callbacks'],
                    order: 'asc',
                    type: 'alphabetical',
                },
            ],
            'perfectionist/sort-named-imports': [
                'warn',
                { order: 'asc', type: 'alphabetical' },
            ],
            'perfectionist/sort-object-types': [
                'error',
                {
                    customGroups: [
                        {
                            elementNamePattern: '^(id|uuid)$',
                            groupName: 'identity',
                        },
                        {
                            elementNamePattern: '^on[A-Z]',
                            groupName: 'callbacks',
                        },
                    ],
                    groups: ['identity', 'unknown', 'callbacks'],
                    order: 'asc',
                    type: 'alphabetical',
                },
            ],
            'perfectionist/sort-objects': [
                'warn',
                {
                    customGroups: [
                        {
                            elementNamePattern: '^on[A-Z]',
                            groupName: 'callbacks',
                        },
                    ],
                    groups: ['unknown', 'callbacks'],
                    order: 'asc',
                    type: 'alphabetical',
                },
            ],
            'react/jsx-sort-props': [
                'warn',
                {
                    callbacksLast: true,
                    ignoreCase: true,
                    locale: 'auto',
                    multiline: 'last',
                    reservedFirst: ['key', 'ref'],
                    shorthandFirst: true,
                    shorthandLast: false,
                },
            ],
        },
    },
    {
        // Command-line scripts report to the terminal.
        files: ['scripts/**'],
        rules: { 'no-console': 'off' },
    },
    {
        files: ['**/*.test.{ts,tsx}'],
        rules: {
            // A focused or skipped test committed by accident silently turns
            // the rest of the suite (or that test) off in CI.
            'no-restricted-properties': [
                'error',
                ...['describe', 'it', 'test'].flatMap(object =>
                    ['only', 'skip', 'todo'].map(property => ({
                        message: `${object}.${property} must not be committed.`,
                        object,
                        property,
                    }))
                ),
            ],
        },
    },
])

export default eslintConfig
