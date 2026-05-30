import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "AI Review Assistant",
    template: "%s | AI Review Assistant",
  },
  description:
    "Help businesses get better Google reviews with AI-powered assistance. Scan, review, done.",
  keywords: ["google review", "AI review", "business reviews", "QR code review"],
  openGraph: {
    title: "AI Review Assistant",
    description: "Help businesses get better Google reviews with AI-powered assistance.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
