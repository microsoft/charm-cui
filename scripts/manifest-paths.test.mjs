import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import test from 'node:test';
import ts from 'typescript';
import config from '../custom-elements-manifest.config.mjs';

test('analyzer matches exact repository paths without changing TypeScript source files', () => {
  const globs = ['src/components/button/button.ts', 'src/components/checkbox/checkbox.ts'];
  const sourceFiles = [
    ts.createSourceFile(resolve(globs[0]), '', ts.ScriptTarget.Latest),
    ts.createSourceFile(globs[1], '', ts.ScriptTarget.Latest),
    ts.createSourceFile(resolve('other', globs[0]), '', ts.ScriptTarget.Latest),
  ];
  const originalNames = sourceFiles.map(sf => sf.fileName);
  const modules = config.overrideModuleCreation({
    ts: {
      ...ts,
      createProgram: () => ({
        getTypeChecker: () => ({}),
        getSourceFiles: () => sourceFiles,
      }),
    },
    globs,
  });

  assert.deepEqual(
    modules.map(sf => sf.fileName),
    globs
  );
  assert.deepEqual(
    sourceFiles.map(sf => sf.fileName),
    originalNames
  );
});
