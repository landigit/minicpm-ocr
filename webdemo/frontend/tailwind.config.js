import sharedConfig from './packages/ui/tailwind.config.js';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './packages/ui/src/**/*.{js,ts,jsx,tsx}',
  ],
  presets: [sharedConfig],
  theme: {
    extend: {},
  },
  plugins: [],
};
