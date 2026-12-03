import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "./navbar/page";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://prashamsaa.com.np";
const siteTitle = "Prashamsa Aryal — AI & Full-Stack Engineer";
const siteDescription =
  "Final-year ECE student at Pulchowk Campus building and evaluating AI systems: network-security ML, retrieval-augmented learning tools, and full-stack web products.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Prashamsa Aryal",
  },
  description: siteDescription,
  keywords: [
    "Prashamsa Aryal",
    "AI engineer",
    "full-stack developer",
    "machine learning",
    "network security",
    "Next.js",
    "Pulchowk Campus",
    "IEEE WIE",
  ],
  authors: [{ name: "Prashamsa Aryal", url: siteUrl }],
  creator: "Prashamsa Aryal",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Prashamsa Aryal",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/whoami.png",
        width: 1200,
        height: 1200,
        alt: "Prashamsa Aryal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/whoami.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-emerald-600 focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <NavBar />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
