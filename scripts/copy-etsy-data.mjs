import { copyFile, mkdir } from 'node:fs/promises';
await mkdir('public', { recursive: true });
await copyFile('data.js', 'public/data.js');
console.log('Copied current Etsy catalog data.js into the Vite public folder.');
