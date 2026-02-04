import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Poppins, Inter, DM_Sans} from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const gopherLike = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-gopher",
});

export const metadata: Metadata = {
  title: "Lilac Template",
  description: "A cloned web page made with Next.js and Tailwind CSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${gopherLike.variable} antialiased`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
