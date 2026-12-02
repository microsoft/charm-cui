import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
let temporaryDirectory;
let packedPackageDirectory;
let manifest;

before(() => {
  temporaryDirectory = realpathSync(mkdtempSync(join(tmpdir(), 'cui-package-exports-')));
  assert.ok(process.env.npm_execpath, 'Run this regression with pnpm test:package');
  const packageManager = process.env.npm_execpath;
  const isJavaScript = /\.[cm]?js$/i.test(packageManager);
  const command = isJavaScript ? process.execPath : packageManager;
  const args = [...(isJavaScript ? [packageManager] : []), 'pack', '--pack-destination', temporaryDirectory];
  execFileSync(command, args, {
    cwd: packageRoot,
    // The build runs separately; packing must not reinstall Playwright via prepare.
    env: { ...process.env, npm_config_ignore_scripts: 'true' },
    stdio: 'pipe',
  });
  const archives = readdirSync(temporaryDirectory).filter(file => file.endsWith('.tgz'));
  assert.equal(archives.length, 1, 'Packing should produce exactly one archive');
  packedPackageDirectory = join(temporaryDirectory, 'node_modules', '@charm-ux', 'cui');
  mkdirSync(packedPackageDirectory, { recursive: true });
  execFileSync('tar', ['-xz', '--strip-components=1'], {
    cwd: packedPackageDirectory,
    input: readFileSync(join(temporaryDirectory, archives[0])),
  });
  manifest = JSON.parse(readFileSync(join(packedPackageDirectory, 'package.json'), 'utf8'));
});

after(() => {
  if (temporaryDirectory) {
    rmSync(temporaryDirectory, { recursive: true, force: true });
  }
});

function exportTargets(value) {
  if (typeof value === 'string') {
    return [value];
  }
  if (value === null) {
    return [];
  }
  return Object.values(value).flatMap(exportTargets);
}

test('every explicit non-wildcard export target is a file in the packed package', () => {
  for (const [subpath, value] of Object.entries(manifest.exports)) {
    if (subpath.includes('*')) {
      continue;
    }
    for (const target of exportTargets(value)) {
      if (!target.includes('*')) {
        assert.ok(target.startsWith('./'), `${subpath}: expected a relative package target`);
        assert.doesNotThrow(
          () => readFileSync(resolve(packedPackageDirectory, target)),
          `${subpath}: ${target} is missing from the packed package`
        );
      }
    }
  }
});

test('the supported JSX declaration export resolves from a packed consumer installation', () => {
  const require = createRequire(join(temporaryDirectory, 'consumer.cjs'));
  const declaration = require.resolve('@charm-ux/cui/custom-elements-jsx.d.ts');
  assert.equal(declaration, join(packedPackageDirectory, 'custom-element-jsx.d.ts'));
  assert.match(readFileSync(declaration, 'utf8'), /namespace JSX/);
});
