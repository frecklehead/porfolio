import { Anybody, Instrument_Sans } from "next/font/google";
import "./globals.css";

const anybody = Anybody({
  variable: "--font-anybody",
  subsets: ["latin"],
  axes: ["wdth"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

const description =
  "Software engineer and AI researcher in Kathmandu, Nepal. Researching speech, video verification and network security, and builder of LabSathi.";

export const metadata = {
  title: "Prashamsa Aryal, Software Engineer and AI Researcher",
  description,
  openGraph: { title: "Prashamsa Aryal, Software Engineer and AI Researcher", description, type: "website" },
};

export const viewport = { themeColor: "#BBD6A3" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anybody.variable} ${instrument.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
