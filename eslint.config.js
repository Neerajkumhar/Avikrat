import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [js.configs.recommended, tseslint.configs.recommended, reactRefresh.configs.vite],
    plugins: { 'react-hooks': reactHooks },
    rules: {
      // Mirrors `noUnusedParameters` in tsconfig.app.json, which exempts any
      // parameter whose name begins with an underscore. Without this the two
      // disagree and the same file can pass `tsc` and fail `lint`. Only args are
      // exempted: `noUnusedLocals` does not honour the underscore convention,
      // so neither does this.
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],

      // The plugin's bundled configs are deliberately not extended: they enable
      // the React Compiler rule set, but this build does not run the Compiler.
      // `set-state-in-effect` would reject the plan's useAsync fetch pattern, so
      // those rules are dropped; the non-conflicting correctness rules are kept.
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'react-hooks/set-state-in-render': 'error',
      'react-hooks/static-components': 'error',
      'react-hooks/immutability': 'error',
      'react-hooks/refs': 'error',
      'react-hooks/purity': 'error',
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
])
