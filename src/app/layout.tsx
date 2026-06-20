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
  title: "PKK Desa Babat - Kabupaten Lamongan",
  description:
    "Website Resmi Tim Penggerak PKK Desa Babat, Kecamatan Babat, Kabupaten Lamongan - Mewujudkan Keluarga Sehat, Sejahtera, Mandiri, dan Harmonis",
  keywords: [
    "PKK",
    "Desa Babat",
    "Kabupaten Lamongan",
    "Pemberdayaan Kesejahteraan Keluarga",
  ],
  authors: [{ name: "Tim Penggerak PKK Desa Babat" }],
  icons: { icon: "/pkk-logo.png" },
  openGraph: {
    title: "PKK Desa Babat - Kabupaten Lamongan",
    description:
      "Website Resmi Tim Penggerak PKK Desa Babat, Kecamatan Babat, Kabupaten Lamongan",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
