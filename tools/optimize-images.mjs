/**
 * Gera as versões otimizadas (WebP) das fotos de /assets para /public/images.
 * Rodar com: npm run images
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const SRC = new URL('../assets/', import.meta.url).pathname;
const OUT = new URL('../public/images/', import.meta.url).pathname;

await mkdir(OUT, { recursive: true });

const jobs = [
  // Foto corporativa (seção Sobre) — 2 tamanhos para srcset
  { in: 'img1.jpg', out: 'profile-960.webp', width: 960, quality: 82 },
  { in: 'img1.jpg', out: 'profile-480.webp', width: 480, quality: 80 },
  // Foto 2 com fundo (reserva / og image)
  { in: 'img2.png', out: 'profile-alt-960.webp', width: 960, quality: 82 },
  // Recorte sem fundo (Hero) — preserva alpha
  { in: 'img2-removebg.png', out: 'hero-cutout.webp', width: 500, quality: 90 },
  // OG image em JPEG (compatibilidade com crawlers)
  { in: 'img1.jpg', out: 'og-image.jpg', width: 1200, height: 630, quality: 80, jpeg: true },
];

for (const job of jobs) {
  let img = sharp(SRC + job.in).resize({
    width: job.width,
    height: job.height,
    fit: job.height ? 'cover' : 'inside',
    position: 'top',
    withoutEnlargement: true,
  });
  img = job.jpeg ? img.jpeg({ quality: job.quality, mozjpeg: true }) : img.webp({ quality: job.quality });
  const info = await img.toFile(OUT + job.out);
  console.log(`${job.out} — ${(info.size / 1024).toFixed(0)} KB (${info.width}x${info.height})`);
}
