import js from '@eslint/js';
import prettier from 'eslint-config-prettier/flat';
import globals from 'globals';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';

// Only lint TypeScript sources, matching the previous `eslint . --ext .ts` scope.
const tsFiles = ['**/*.ts'];

export default [
    { ignores: ['dist/**', 'coverage/**'] },
    { files: tsFiles, ...js.configs.recommended },
    {
        files: tsFiles,
        languageOptions: {
            parser: tsParser,
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: { ...globals.es2021, ...globals.node },
        },
        plugins: { '@typescript-eslint': tsPlugin },
        rules: {
            ...tsPlugin.configs['eslint-recommended'].rules,
            ...tsPlugin.configs.recommended.rules,
        },
    },
    { files: tsFiles, ...prettier },
];
