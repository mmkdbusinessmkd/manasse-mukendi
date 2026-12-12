import { getImageProps } from 'next/image';

/**
 * Lighter AVIF/WebP variants for a local image, sized for the visitor's screen.
 * Keep the original file in `src`: it stays the reference for search engines and older browsers.
 * Spread this before `src` so browsers do not start downloading the original first.
 */
export function responsiveImage(src: string, sizes: string) {
  const { props } = getImageProps({ src, alt: '', width: 1920, height: 1920, sizes });
  return { srcSet: props.srcSet, sizes };
}
