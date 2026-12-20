import { copyFile, mkdir, access, writeFile } from 'node:fs/promises';
await mkdir('public', { recursive: true });
try {
  await access('data.js');
  await copyFile('data.js', 'public/data.js');
  console.log('Copied current Etsy catalog data.js into the Vite public folder.');
} catch {
  // Allow the storefront to build while the catalog is being restored.
  await writeFile('public/data.js', 'window.PRODUCTS = [];\\n');
  console.warn('data.js is missing; built with an empty product catalog. Add the Etsy catalog to populate products.');
}
