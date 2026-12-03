import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "Motifyra | Creative Partner for Software Startups",
  description: "Launch and demo videos that actually convert.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/gyk4cgc.css" />
      </head>
      <body className="min-h-dvh antialiased">{children}</body>
      <Analytics />
    </html>
  );
}