import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/components/auth-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ServiceHub - Professional Services Booking Platform",
  description: "Connect with trusted service providers for all your needs. Book electricians, plumbers, technicians and more with ease.",
  keywords: ["services", "booking", "technicians", "professionals", "home services"],
  authors: [{ name: "ServiceHub Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "ServiceHub - Professional Services Booking Platform",
    description: "Connect with trusted service providers for all your needs",
    url: "https://servicehub.com",
    siteName: "ServiceHub",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ServiceHub - Professional Services Booking Platform",
    description: "Connect with trusted service providers for all your needs",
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
