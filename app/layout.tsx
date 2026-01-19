import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Movie Rating Analytics | SQL Solution Demo",
  description: "Full-stack implementation of LeetCode Movie Rating problem with Next.js, TypeScript, and SQLite",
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
      </body>
    </html>
  );
}
