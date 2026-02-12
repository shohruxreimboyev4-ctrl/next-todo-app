import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ✅ Sening asosiy domain (Vercel -> Domains)
const SITE_URL = "https://next-todo-app-flame-ten.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Todo App - RGB(13, 177, 130)",
    template: "%s | Todo App",
  },
  description: "Next.js Todo List with MockAPI and TypeScript",

  icons: {
    icon: "/favicon.ico",
  },

  // ✅ Telegram/FB/Discord preview shu yerdan olinadi
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Todo App - RGB(13, 177, 130)",
    description: "Next.js Todo List with MockAPI and TypeScript",
    siteName: "Todo App",
    images: [
      {
        url: "/og.png", // ✅ public/og.png bo'lishi shart
        width: 1200,
        height: 630,
        alt: "Todo App preview image",
      },
    ],
  },

  // ✅ Twitter preview
  twitter: {
    card: "summary_large_image",
    title: "Todo App - RGB(13, 177, 130)",
    description: "Next.js Todo List with MockAPI and TypeScript",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
