// This file copies the MDX files form the `src` directory to the `dist` directory so they can be used in the Utopia site.
import fs from 'fs';
import path from 'path';

function copyMdxFiles(srcDir, destDir, exclude = []) {
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir);
  }

  fs.readdirSync(srcDir).forEach(file => {
    if (exclude.includes(file)) {
      return;
    }

    const srcFile = path.join(srcDir, file);
    const destFile = path.join(destDir, file);

    if (fs.lstatSync(srcFile).isDirectory()) {
      const newDestDir = srcFile.includes('components')
        ? './dist/docs/components'
        : srcFile.replace('src', 'dist/docs');
      copyMdxFiles(srcFile, newDestDir);
    } else if (path.extname(file) === '.mdx') {
      fs.copyFileSync(srcFile, destFile);
    }
  });
}

copyMdxFiles('./src', './dist/docs', ['shared', 'themes']);
