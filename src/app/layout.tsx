import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import ThemeProvider from "@/components/providers/ThemeProvider";
import AppLayout from "@/components/layout/AppLayout";
import PageTransition from "@/components/PageTransition";

import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "LocalConnect",
    template: "%s | LocalConnect",
  },
  description: "Find and connect with trusted local businesses.",
  keywords: [
    "Local Businesses",
    "Business Directory",
    "Restaurant",
    "Salon",
    "Medical Store",
    "LocalConnect",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body
        className="
          min-h-screen
          bg-slate-50
          text-zinc-900
          antialiased
          transition-colors
          duration-300
          dark:bg-zinc-950
          dark:text-white
        "
      >
        <ThemeProvider>
          <AppLayout>
            <PageTransition>
              {children}
            </PageTransition>
          </AppLayout>

          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                borderRadius: "14px",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}