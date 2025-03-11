import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import logoIcon from "../../public/logo-icon.png";
import logo from "../../public/logo.png";
import { Toaster } from "../components/ui/toaster";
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
  title: `Application Form | ${process.env.WEBSITE_NAME!}`,
  description:
    "Makers and Leaders Hub (MALhub) is an open, serene and beautiful shared workspace for startups and entrepreneurs at a lower cost.",
  openGraph: {
    type: "website",
    url:
      process.env.NODE_ENV === "production"
        ? process.env.SITE_URL!
        : "http://localhost:3000/",
    title: `Application Form | ${process.env.WEBSITE_NAME!}`,
    description:
      "Makers and Leaders Hub (MALhub) is an open, serene and beautiful shared workspace for startups and entrepreneurs at a lower cost.",
    siteName: `${process.env.WEBSITE_NAME!}`,
    images: [
      {
        url: process.env.SITE_URL! + "/logo.png" || logo.src,
      },
    ],
  },
  icons: {
    icon: process.env.SITE_URL! + "/logo-icon.png" || logoIcon.src,
    shortcut: process.env.SITE_URL! + "/logo-icon.png" || logoIcon.src,
    apple: process.env.SITE_URL! + "/logo-icon.png" || logoIcon.src,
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
        <main>{children}</main>
        <Toaster />
      </body>
    </html>
  );
}
