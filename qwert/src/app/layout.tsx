import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LocalBiz - Find the Best Local Businesses",
  description: "Discover and connect with local businesses in your area. Search restaurants, shops, services, and more with reviews, ratings, and contact information.",
  keywords: ["LocalBiz", "business directory", "local search", "restaurants", "shopping", "services", "reviews", "ratings"],
  authors: [{ name: "LocalBiz Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "LocalBiz - Find Local Businesses",
    description: "Discover the best local businesses in your area",
    url: "https://localbiz.com",
    siteName: "LocalBiz",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LocalBiz - Find Local Businesses",
    description: "Discover the best local businesses in your area",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
