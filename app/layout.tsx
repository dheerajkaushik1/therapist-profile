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
  title: "Dr. Maya Reynolds, PsyD | Anxiety & Trauma Therapist in Santa Monica, CA",
  description: "Dr. Maya Reynolds, PsyD is a licensed clinical psychologist in Santa Monica, California, specializing in anxiety, trauma, burnout, and EMDR therapy for high-achieving adults. In-person and telehealth sessions available.",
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
