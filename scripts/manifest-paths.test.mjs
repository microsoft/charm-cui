import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';
import ts from 'typescript';
import config from '../custom-elements-manifest.config.mjs';

test('analyzer matches exact repository paths without changing TypeScript source files', () => {
  const globs = ['src/components/button/button.ts', 'src/components/checkbox/checkbox.ts'];
  const sourceFiles = [
    ts.createSourceFile(resolve(globs[0]), 'export class Button {}', ts.ScriptTarget.Latest),
    ts.createSourceFile(globs[1], 'export class Checkbox {}', ts.ScriptTarget.Latest),
    ts.createSourceFile(resolve('other', globs[0]), '', ts.ScriptTarget.Latest),
  ];
  const originalNames = sourceFiles.map(sf => sf.fileName);
  const modules = config.overrideModuleCreation({
    ts: {
      ...ts,
      createProgram: () => ({
        getTypeChecker: () => ({}),
        getSourceFiles: () => [...sourceFiles].reverse(),
      }),
    },
    globs: [...globs].reverse(),
  });

  assert.deepEqual(
    modules.map(sf => sf.fileName),
    globs
  );
  assert.deepEqual(
    sourceFiles.map(sf => sf.fileName),
    originalNames
  );
  assert.equal(modules[0].getText(), sourceFiles[0].getText());
  assert.equal(modules[0].statements[0].parent, modules[0]);
  assert.notEqual(modules[0], sourceFiles[0]);
});

test('React generation does not rewrite element field names or leak aliases into the manifest', () => {
  const manifest = {
    schemaVersion: '1.0.0',
    modules: [
      {
        kind: 'javascript-module',
        path: 'src/components/example/example.ts',
        exports: [{ kind: 'js', name: 'CuiExample', declaration: { name: 'CuiExample' } }],
        declarations: [
          {
            kind: 'class',
            name: 'CuiExample',
            tagName: 'cui-example',
            customElement: true,
            members: [{ kind: 'field', name: 'readonly', type: { text: 'boolean' } }],
            attributes: [{ name: 'readonly', fieldName: 'readonly', type: { text: 'boolean' } }],
            events: [{ name: 'example-change', type: { text: 'CustomEvent<SelectedValue>' } }],
          },
        ],
      },
    ],
  };
  config.plugins
    .find(plugin => plugin.name === 'event-detail-type-exports')
    .analyzePhase({
      ts,
      node: ts.createSourceFile(
        'example.ts',
        'export interface SelectedValue { value: string }',
        ts.ScriptTarget.Latest,
        true
      ).statements[0],
      moduleDoc: manifest.modules[0],
    });
  config.plugins
    .find(plugin => plugin.name === 'event-detail-type-exports')
    .packageLinkPhase({ customElementsManifest: manifest });
  const original = structuredClone(manifest);
  const cwd = process.cwd();
  const directory = mkdtempSync(join(tmpdir(), 'cui-manifest-'));
  try {
    process.chdir(directory);
    config.plugins
      .find(plugin => plugin.name === 'react-wrappers')
      .packageLinkPhase({
        customElementsManifest: manifest,
      });
    assert.deepEqual(manifest, original);
    const react = readFileSync(join(directory, 'dist/react/CuiExample.d.ts'), 'utf8');
    assert.match(react, /readOnly\?/);
    assert.match(react, /event: CuiExampleExampleChangeElementEvent/);
    assert.doesNotMatch(react, /CuiExampleElementEventCuiExample/);
    assert.match(react, /CustomEvent<SelectedValue>/);
    assert.match(react, /CuiExample as CuiExampleElement,\s+SelectedValue/);
    config.plugins
      .find(plugin => plugin.name === '@wc-toolkit/jsx-types')
      .packageLinkPhase({
        customElementsManifest: manifest,
      });
    const jsx = readFileSync(join(directory, 'custom-element-jsx.d.ts'), 'utf8');
    assert.match(jsx, /CuiExample\["readonly"\]/);
    assert.doesNotMatch(jsx, /CuiExample\["readOnly"\]/);
    assert.match(jsx, /import type \{\s*CuiExample,\s*SelectedValue,?\s*\}/);
  } finally {
    process.chdir(cwd);
    rmSync(directory, { recursive: true, force: true });
  }
});
