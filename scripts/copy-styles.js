// This file copies the theme CSS files form the `dist` directory to the `cdn` directory
import fs from 'fs';
import path from 'path';

function copyCSSFiles(srcDir, destDir, exclude = []) {
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir);
  }

  fs.readdirSync(srcDir).forEach(file => {
    if (exclude.includes(file)) {
      return;
    }

    const srcFile = path.join(srcDir, file);
    const destFile = path.join(destDir, file);

    if (path.extname(file) === '.css') {
      fs.copyFileSync(srcFile, destFile);
    }
  });
}

copyCSSFiles('./dist/themes/cui', './cdn/themes/cui');
