import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const siteUrl =
  process.env.NODE_ENV === "production"
    ? process.env.SITE_URL!
    : "http://localhost:3001";

export const metadata: Metadata = {
  title: `Application Form | ${process.env.WEBSITE_NAME!}`,
  description:
    "Makers and Leaders Hub (MALhub) is an open, serene and beautiful shared workspace for startups and entrepreneurs at a lower cost.",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `Application Form | ${process.env.WEBSITE_NAME!}`,
    description:
      "Makers and Leaders Hub (MALhub) is an open, serene and beautiful shared workspace for startups and entrepreneurs at a lower cost.",
    siteName: `${process.env.WEBSITE_NAME!}`,
    images: [
      {
        url: `${siteUrl}/logo.png`,
      },
    ],
  },
  icons: {
    icon: `${siteUrl}/logo-icon.png`,
    shortcut: `${siteUrl}/logo-icon.png`,
    apple: `${siteUrl}/logo-icon.png`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
