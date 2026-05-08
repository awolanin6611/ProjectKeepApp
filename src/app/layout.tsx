import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ProjectKeep",
  description: "A home project organizer with built-in inspiration assistant."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
