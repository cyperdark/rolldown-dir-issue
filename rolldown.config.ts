import { defineConfig } from 'rolldown';
import { wasm } from 'rolldown-plugin-wasm';


export default defineConfig({
  input: './index.ts',
  platform: 'node',

  plugins: [wasm({ targetEnv: 'node' })],

  output: {
    format: 'esm',
  },
});