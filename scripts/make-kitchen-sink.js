import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '../custom-elements.json'), 'utf8'));

function getComponents(customElementsManifest, exclude) {
  return (
    customElementsManifest.modules?.map(
      mod => mod?.declarations?.filter(dec => !exclude?.includes(dec.name) && (dec.customElement || dec.tagName)) || []
    ) || []
  ).flat();
}

function generateKitchenSink(customElementsManifest, exclude) {
  const components = getComponents(customElementsManifest, exclude);

  let componentPaths = components
    .map(component => {
      return `export * from './components/${component.tagName.replace('cui-', '')}/index.js';`;
    })
    .join('\n');
  componentPaths += `\nexport { project } from './project-config.js';`;

  fs.writeFileSync('./src/kitchen-sink.ts', componentPaths);
  fs.writeFileSync('./dist/kitchen-sink.js', componentPaths);
}

generateKitchenSink(manifest);
