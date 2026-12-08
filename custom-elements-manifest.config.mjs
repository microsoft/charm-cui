import { createRequire } from 'module';
import { relative } from 'node:path';
import { cemInheritancePlugin } from 'custom-elements-manifest-inheritance';
import { cemSorterPlugin } from '@wc-toolkit/cem-sorter';
import { jsxTypesPlugin } from '@wc-toolkit/jsx-types';
import { lazyLoaderPlugin } from '@wc-toolkit/lazy-loader';
import { reactWrapperPlugin } from '@wc-toolkit/react-wrappers';
import { jsDocTagsPlugin } from '@wc-toolkit/jsdoc-tags';
import { getTsProgram, typeParserPlugin } from '@wc-toolkit/type-parser';

const require = createRequire(import.meta.url);
const fuiCEM = require('@charm-ux/fui/custom-elements.json');

const reactWrappers = reactWrapperPlugin({
  outdir: 'dist/react',
  modulePath: (name, tagName) => `../components/${tagName.replace('cui-', '')}/index.js`,
  ssrSafe: true,
  stronglyTypedEvents: true,
});

export default {
  exclude: [
    '**/*.performance.ts',
    '**/*.stories.ts',
    '**/*.styles.ts',
    '**/*.test.ts',
    '**/*.test-harness.ts',
    '**/index.ts',
    '**/types.ts',
  ],
  globs: ['src/components/**/*.ts', 'src/base/**/*.ts'],
  litelement: true,
  packagejson: true,
  plugins: [
    cemSorterPlugin({}),
    typeParserPlugin({ parseObjectTypes: 'partial', parseParameters: true }),
    cemInheritancePlugin({ externalManifests: [fuiCEM] }),
    {
      ...reactWrappers,
      packageLinkPhase({ customElementsManifest }) {
        // React attribute aliases must not change the element metadata used by other generators.
        reactWrappers.packageLinkPhase({ customElementsManifest: structuredClone(customElementsManifest) });
      },
    },
    jsxTypesPlugin({
      componentTypePath: (_name, _tag, modulePath) =>
        `./${modulePath.replace(/^src\//, 'dist/').replace(/\.ts$/, '.d.ts')}`,
      stronglyTypedEvents: true,
    }),
    lazyLoaderPlugin({
      outdir: 'cdn',
      importPathTemplate: (name, tagName) => `./components/${tagName.replace('cui-', '')}/index.js`,
      fileName: 'lazy-loader.js',
    }),
    jsDocTagsPlugin({
      tags: {
        since: {},
        status: {},
        figma: {},
        dependency: {
          mappedName: 'dependencies',
          isArray: true,
        },
      },
    }),
  ],
  overrideModuleCreation: ({ ts, globs }) => {
    const program = getTsProgram(ts, globs, 'tsconfig.json');
    const sources = new Map(
      program.getSourceFiles().map(sf => [relative(process.cwd(), sf.fileName).replaceAll('\\', '/'), sf])
    );
    return [...globs].sort().map(fileName => {
      const source = sources.get(fileName);
      if (!source) {
        throw new Error(`TypeScript did not load analyzer input: ${fileName}`);
      }
      return ts.createSourceFile(fileName, source.text, source.languageVersion, true, source.scriptKind);
    });
  },
};
