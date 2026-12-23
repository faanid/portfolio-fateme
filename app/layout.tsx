import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { I18nProvider } from "@/lib/i18n/context";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fateme Kharazmi — Frontend Developer",
  description:
    "Frontend developer with an engineering mindset, building thoughtful digital experiences with React, Next.js, and TypeScript.",
  keywords: [
    "Fateme Kharazmi",
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Web Development",
  ],
  authors: [{ name: "Fateme Kharazmi" }],
  creator: "Fateme Kharazmi",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Fateme Kharazmi — Frontend Developer",
    description:
      "Thoughtful digital experiences, frontend engineering, and selected work.",
    siteName: "Fateme Kharazmi Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <I18nProvider>{children}</I18nProvider>
        <Analytics />
      </body>
    </html>
  );
}
