import type { Metadata } from "next";
import PublicAnalytics from "./components/PublicAnalytics";
import { SITE_URL, PROFILE_IMAGE_URL, PROFILE_IMAGE_ALT, PROFILE_IMAGE_WIDTH, PROFILE_IMAGE_HEIGHT, SITE_TITLE, SITE_DESCRIPTION } from "../lib/site-profile";
import "./globals.css";
import "./identity.css";
import "./polish.css";
import "./mobile.css";
import "./clarity.css";
import "./brand-textures.css";
import "./mobile-refinements.css";
import "./site-layout.css";
import "./reference-design.css";
import "./motion.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: "Manassé Mukendi",
  authors: [{ name: "Manassé Mukendi", url: SITE_URL }],
  creator: "Manassé Mukendi",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    locale: "fr_CD",
    url: `${SITE_URL}/`,
    siteName: "Manassé Mukendi",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: PROFILE_IMAGE_URL, secureUrl: PROFILE_IMAGE_URL, type: "image/jpeg", width: PROFILE_IMAGE_WIDTH, height: PROFILE_IMAGE_HEIGHT, alt: PROFILE_IMAGE_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: PROFILE_IMAGE_URL, alt: PROFILE_IMAGE_ALT }],
  },
  verification: {
    google: "4d_ZXQs7PN55JeZ_tB2xVSSPkjddHri67WOEBsxviEo",
  },
  // Google shows this square portrait next to the site in search results (multiples of 48 px).
  // The private area keeps the MM logo through its own layout.
  icons: {
    icon: [
      { url: "/images/brand/favicon-portrait-48.png", sizes: "48x48", type: "image/png" },
      { url: "/images/brand/favicon-portrait-96.png", sizes: "96x96", type: "image/png" },
      { url: "/images/brand/favicon-portrait-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: "/images/brand/favicon-portrait-192.png", sizes: "192x192", type: "image/png" },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><head><link rel="preload" href="/fonts/manrope-latin-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head><body>{children}<PublicAnalytics /></body></html>;
}
