import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://abinashray.com";
const title = "Abinash Ray — Building Technology Beyond Borders";
const description =
  "Abinash Ray is an engineering student heading to Sichuan Information Vocational Technology College, China, for an IoT-focused exchange program. Partner with his journey.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Abinash Ray",
  },
  description,
  keywords: [
    "Abinash Ray",
    "student exchange program",
    "SVCIT China",
    "IoT engineering",
    "sponsor engineering student",
    "AI SoilBuddy",
    "Smart India Hackathon",
    "Sister Nivedita University",
  ],
  authors: [{ name: "Abinash Ray" }],
  creator: "Abinash Ray",
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: "Abinash Ray",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Abinash Ray — Building Technology Beyond Borders",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#050507",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col bg-bg text-ink-primary">
        {children}
      </body>
    </html>
  );
}
