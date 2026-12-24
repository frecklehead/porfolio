import type { Metadata } from "next";
import { Cormorant_Garamond, Space_Mono, Caveat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["300", "400", "600"],
    variable: "--font-cormorant",
    style: ["normal", "italic"],
});

const spaceMono = Space_Mono({
    subsets: ["latin"],
    weight: ["400", "700"],
    variable: "--font-space-mono",
    style: ["normal", "italic"],
});

const caveat = Caveat({
    subsets: ["latin"],
    weight: ["400", "700"],
    variable: "--font-caveat",
});

export const metadata: Metadata = {
    title: "Evelyn Harper | A Girl Who Codes But Also Paints",
    description: "Portfolio of Evelyn Harper. A girl who codes but also paints.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${cormorant.variable} ${spaceMono.variable} ${caveat.variable} antialiased`}>
                {children}
            </body>
        </html>
    );
}
