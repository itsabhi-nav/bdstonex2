import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import FloatingActions from "@/components/FloatingActions";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'BD Stonex - Professional Stone Solutions',
  description: 'Leading provider of premium granite and natural stone solutions for residential and commercial projects. Expert fabrication, installation, and consultation services.',
  keywords: 'granite countertops, natural stone, kitchen renovation, bathroom design, commercial stone, stone fabrication, installation services',
  authors: [{ name: 'BD Stonex' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f2750a',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en" className="scroll-smooth">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-neutral-900`}
        >
          {children}
          <FloatingActions />
        </body>
    </html>
  );
}
