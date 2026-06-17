import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { globSync } from 'glob';
import { defineConfig, UserConfigExport } from 'vite';
import dts from 'vite-plugin-dts';

// Get all component files for individual builds
const componentEntries = globSync('./src/**/*.ts', {
  ignore: ['**/*.d.ts', '**/*.mdx', '**/*.stories.ts', '**/*.styles.ts', '**/*.test.ts', '**/*.test-harness.ts'],
}).reduce(
  (entries, file) => {
    // Remove 'src/' and file extension: src/components/button.ts -> components/button
    const name = path.relative('src', file.slice(0, file.length - path.extname(file).length));
    // Expand to absolute path
    const filePath = fileURLToPath(new URL(file, import.meta.url));
    entries[name] = filePath;
    return entries;
  },
  {} as Record<string, string>
);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const buildTarget = process.env.BUILD_TARGET;

const kitchenSinkConfig: UserConfigExport = defineConfig({
  build: {
    outDir: path.join(__dirname, './public/html'),
    lib: {
      entry: path.join(__dirname, './src/kitchen-sink.ts'),
      name: 'cui',
      formats: ['es'],
      fileName: 'index',
    },
  },
});

const reactConfig: UserConfigExport = defineConfig({
  build: {
    outDir: path.join(__dirname, './public/react'),
    lib: {
      entry: path.join(__dirname, './dist/react/index.js'),
      name: 'react-cui',
      formats: ['es'],
      fileName: 'index',
    },
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: {
        inlineDynamicImports: true,
      },
      onwarn(warning, warn) {
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE') {
          return;
        }
        warn(warning);
      },
    },
  },
});

// CDN individual components config
const cdnConfig = defineConfig({
  build: {
    outDir: path.join(__dirname, './cdn'),
    minify: true,
    sourcemap: false,
    lib: {
      entry: componentEntries,
      formats: ['es'],
    },
    rollupOptions: {
      output: {
        // Preserve directory structure
        entryFileNames: '[name].js',
        chunkFileNames: 'shared/[name]-[hash].js',
      },
    },
  },
  plugins: [
    dts({ tsconfigPath: './tsconfig.cdn.json' }),
    {
      name: 'copy-custom-elements',
      apply: 'build',
      writeBundle() {
        const cemSource = path.join(__dirname, './custom-elements.json');
        const cemDest = path.join(__dirname, './cdn/custom-elements.json');
        fs.copyFileSync(cemSource, cemDest);
        const reactTypesSrc = path.join(__dirname, './custom-element-jsx.d.ts');
        const reactTypesDest = path.join(__dirname, './cdn/custom-element-jsx.d.ts');
        fs.copyFileSync(reactTypesSrc, reactTypesDest);
      },
    },
  ],
});

// Export based on BUILD_TARGET
export default buildTarget === 'kitchen-sink'
  ? kitchenSinkConfig
  : buildTarget === 'react'
    ? reactConfig
    : buildTarget === 'cdn'
      ? cdnConfig
      : kitchenSinkConfig; // default
