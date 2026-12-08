import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Keeyur Khatri | Educator & Founder",
  description: "Official portfolio of Keeyur Khatri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}