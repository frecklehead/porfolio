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
  title: "Prashamsa Aryal | Full-Stack Developer",
  description: "Portfolio of Prashamsa Aryal — full-stack developer building modern web applications with Next.js, React, and AI.",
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
