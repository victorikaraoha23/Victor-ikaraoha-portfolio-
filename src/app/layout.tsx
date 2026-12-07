import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "Victor Ikaraoha — Software Developer & Builder", template: "%s | Victor Ikaraoha" },
  description: "The personal portfolio of Victor Ikaraoha — software developer building useful products, intelligent systems, and automation.",
  openGraph: { type: "website", title: "Victor Ikaraoha — Software Developer & Builder", description: "Software, AI, automation, and products built with curiosity and intention.", siteName: "Victor Ikaraoha" },
  twitter: { card: "summary_large_image", title: "Victor Ikaraoha — Software Developer & Builder", description: "Software, AI, automation, and products built with curiosity and intention." },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={geistSans.variable + " " + geistMono.variable}><body>{children}</body></html>;
}
