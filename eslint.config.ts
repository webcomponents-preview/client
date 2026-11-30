import { setTsConfigRootDir } from '@enke.dev/lint';
import { frontend } from '@enke.dev/lint/eslint/presets/frontend';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  ...frontend,
  setTsConfigRootDir(import.meta.dirname),
  {
    ignores: ['dist', 'fixtures', 'reports', 'src/components/layout/legacy', 'src/index.ts', 'src/config.schema.json'],
  },
  {
    // prettier formats index.html and keeps attributes on one line where they fit;
    // with this rule on, both rewrite the file in opposite directions
    rules: { 'html/attrs-newline': 'off' },
  },
  {
    files: ['**/*.test.ts'],
    rules: {
      '@typescript-eslint/no-unused-expressions': ['off'],
      'import/no-unresolved': ['off'],
    },
  },
]);
