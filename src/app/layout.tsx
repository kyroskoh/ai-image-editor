import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Image Editor - Intelligent Photo Enhancement",
  description: "A powerful, web-based AI image editor built with Next.js. Enhance your photos with advanced AI algorithms, drag-and-drop upload, and real-time processing.",
  keywords: ["AI", "image editor", "photo enhancement", "artificial intelligence", "Next.js", "image processing"],
  authors: [{ name: "Kyros" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "AI Image Editor - Intelligent Photo Enhancement",
    description: "Transform your images with AI-powered editing tools. Fast, intuitive, and powerful image enhancement.",
    type: "website",
    url: "https://ai-image-editor.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Image Editor - Intelligent Photo Enhancement",
    description: "Transform your images with AI-powered editing tools. Fast, intuitive, and powerful image enhancement.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
