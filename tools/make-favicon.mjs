/**
 * Gera favicon.ico (PNG embutido) e apple-touch-icon.png a partir do favicon.svg.
 * Rodar com: npm run favicon
 */
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const PUB = new URL('../public/', import.meta.url).pathname;
const svg = await readFile(PUB + 'favicon.svg');

// PNG 64x64 que vai dentro do .ico (formato ICO aceita PNG embutido desde o Vista)
const png = await sharp(svg).resize(64, 64).png().toBuffer();

// Container ICO: ICONDIR (6 bytes) + 1x ICONDIRENTRY (16 bytes) + dados PNG
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reservado
header.writeUInt16LE(1, 2); // tipo: 1 = ícone
header.writeUInt16LE(1, 4); // quantidade de imagens

const entry = Buffer.alloc(16);
entry.writeUInt8(64, 0); // largura
entry.writeUInt8(64, 1); // altura
entry.writeUInt8(0, 2); // paleta (0 = sem)
entry.writeUInt8(0, 3); // reservado
entry.writeUInt16LE(1, 4); // planos de cor
entry.writeUInt16LE(32, 6); // bits por pixel
entry.writeUInt32LE(png.length, 8); // tamanho dos dados
entry.writeUInt32LE(6 + 16, 12); // offset dos dados

await writeFile(PUB + 'favicon.ico', Buffer.concat([header, entry, png]));
console.log(`favicon.ico — ${((6 + 16 + png.length) / 1024).toFixed(1)} KB`);

// Apple touch icon (180x180, fundo opaco)
const apple = await sharp(svg).resize(180, 180).png().toBuffer();
await writeFile(PUB + 'apple-touch-icon.png', apple);
console.log(`apple-touch-icon.png — ${(apple.length / 1024).toFixed(1)} KB`);
