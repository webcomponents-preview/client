import config from '@enke.dev/lint/prettier.config.js';
import type { Config } from 'prettier';

export default {
  ...config,
  printWidth: 120,
} satisfies Config;
