/**
 * Builds a responsive srcSet for the pre-generated WebP variants stored beside each original
 * (for example gallery-photo.webp → gallery-photo-480.webp, gallery-photo-960.webp).
 * The original file stays as the `src` fallback and is used for full-size lightbox views.
 */
export function imageSrcSet(src: string, widths: number[]): string {
  return widths
    .map((width) => `${src.replace(/\.webp$/i, `-${width}.webp`)} ${width}w`)
    .join(', ');
}
