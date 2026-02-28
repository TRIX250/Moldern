import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LiveBackground from "@/components/layout/LiveBackground";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "InzuRwanda - Real Estate Marketplace for Rwanda",
  description: "Find your perfect home, land, or apartment in Rwanda. Verified listings, fast communication with agents, and secure transactions.",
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
        <LiveBackground />
        <main className="content-wrapper">
          {children}
        </main>
      </body>
    </html>
  );
}
