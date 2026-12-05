import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import { site } from "@/data";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const syne = Syne({ variable: "--font-syne", subsets: ["latin"], weight: ["700", "800"] });

export const metadata: Metadata = {
  title: site.brand.siteTitle,
  description: site.brand.siteDescription,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable} antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
