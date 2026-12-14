import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

/** Build AVIF + WebP srcsets for an LCP image, so the <picture> and the preload hint match exactly. */
export async function responsiveSources(src: ImageMetadata, widths = [480, 768, 1024, 1400], sizes = '100vw') {
  const make = async (format: 'avif' | 'webp' | 'jpg', quality: number) => {
    const imgs = await Promise.all(widths.map((w) => getImage({ src, width: w, format, quality })));
    return { srcset: imgs.map((im, i) => `${im.src} ${widths[i]}w`).join(', '), first: imgs[imgs.length - 1].src };
  };
  const avif = await make('avif', 55);
  const webp = await make('webp', 72);
  const fallback = await getImage({ src, width: widths[1], format: 'jpg', quality: 75 });
  return { avif, webp, fallback: fallback.src, sizes, width: src.width, height: src.height };
}
