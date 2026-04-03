import type { Metadata } from "next";
import "./globals.css";
import BackgroundCanvas from "@/components/BackgroundCanvas";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Parikshit Thakar | Portfolio",
  description: "Portfolio project for Parikshit Thakar built with Next.js 14.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full overflow-x-hidden bg-bg-void text-white">
        <BackgroundCanvas />
        <Navbar />
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}
