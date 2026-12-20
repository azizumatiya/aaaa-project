import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/contexts/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SIRAMIK WELDING WORKERS - Invoice Management System",
  description: "Professional invoice management system for welding services",
  keywords: ["SIRAMIK", "WELDING", "Invoice", "Management", "Professional"],
  authors: [{ name: "SIRAMIK WELDING WORKERS" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "SIRAMIK WELDING WORKERS",
    description: "Professional invoice management system for welding services",
    url: "/",
    siteName: "SIRAMIK WELDING WORKERS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SIRAMIK WELDING WORKERS",
    description: "Professional invoice management system for welding services",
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
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
