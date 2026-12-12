/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // Give a replaced image a new file name: its variants are cached for 31 days.
    minimumCacheTTL: 2678400,
  },
  async headers() {
    // Keep testimonial and legacy assets available, but only index the current owner portrait.
    const noindexImages = [
      '/images/peter-ngoyi-portrait.jpg', '/images/peter-ngoyi.png',
      '/images/manasse-portrait-2026.png', '/images/manasse-consultant.webp',
      '/images/manasse-marketing.jpg', '/images/manasse-mukendi-portrait-2026-10.jpg',
      '/images/manasse-mukendi-cutout-v1.png', '/images/manasse-mukendi-accueil-sans-fond.png',
    ].map(source => ({
      source, headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
    }));
    return [
      ...noindexImages,
      // Search engines should index the original portrait, not its resized variants.
      { source: '/_next/image', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
      { source: '/fonts/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      {
        // The private area sets its own, stricter headers in lib/admin/session.ts.
        source: '/((?!admin).*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};
export default nextConfig;
