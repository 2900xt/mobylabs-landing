import type { Metadata } from "next";
import { VT323, Space_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// CRT terminal face (DEC VT320) — title and wordmark only.
const terminal = VT323({
  variable: "--font-terminal",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const mono = Space_Mono({
  variable: "--font-mono-readout",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Moby Labs — Keiko 1",
  description:
    "Keiko 1 hears whales through your hull and puts their bearing on your navigation display in time to change course.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${terminal.variable} ${mono.variable} flex min-h-svh flex-col antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
