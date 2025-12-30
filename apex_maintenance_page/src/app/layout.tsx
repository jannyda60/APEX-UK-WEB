import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "APEX DJS INTERNATIONAL - Maintenance",
  description: "A visually appealing maintenance page for APEX DJS INTERNATIONAL, featuring a background slideshow, a countdown timer, and multilingual support that cycles automatically.",
  keywords: ["APEX DJS INTERNATIONAL", "maintenance", "ETC International College", "Bournemouth", "UK", "students", "Latin America", "Brazil"],
  authors: [{ name: "APEX DJS INTERNATIONAL" }],
  openGraph: {
    title: "APEX DJS INTERNATIONAL - Maintenance",
    description: "Soon connecting students from Latin America and Brazil with Bournemouth, UK",
    siteName: "APEX DJS INTERNATIONAL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "APEX DJS INTERNATIONAL - Maintenance",
    description: "Soon connecting students from Latin America and Brazil with Bournemouth, UK",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
