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

export const metadata = {
  title: "Prashamsa Aryal — AI & Full-Stack Engineer",
  description:
    "Final-year ECE student at Pulchowk Campus building and evaluating AI systems: network-security ML, retrieval-augmented learning tools, and full-stack web products.",
};

export default function RootLayout({ children }) {
  return (

    <html lang="en">
   
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
           <NavBar/>
        {children}
      </body>
    </html>
  );
}
