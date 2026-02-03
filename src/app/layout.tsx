import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sellerrank.io"),
  title: "SellerRank | Elevate Your Marketplace Performance",
  description:
    "Transform your Amazon business with data-driven optimization, intelligent repricing, and fulfillment excellence. Join 2,500+ sellers who increased revenue by 47% in 90 days.",
  keywords: [
    "Amazon seller tools",
    "marketplace optimization",
    "e-commerce",
    "Amazon FBA",
    "repricing software",
    "inventory management",
    "Amazon analytics",
  ],
  authors: [{ name: "SellerRank" }],
  creator: "SellerRank",
  publisher: "SellerRank",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sellerrank.io",
    siteName: "SellerRank",
    title: "SellerRank | Elevate Your Marketplace Performance",
    description:
      "Transform your Amazon business with data-driven optimization. Join 2,500+ sellers who increased revenue by 47% in 90 days.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SellerRank - Marketplace Performance Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SellerRank | Elevate Your Marketplace Performance",
    description:
      "Transform your Amazon business with data-driven optimization. Join 2,500+ sellers who increased revenue by 47% in 90 days.",
    images: ["/og-image.png"],
    creator: "@sellerrank",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  other: {
    "msapplication-TileColor": "#FF9900",
    "theme-color": "#FF9900",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
      >
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
