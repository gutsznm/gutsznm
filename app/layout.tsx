import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const title = `${site.name} | ${site.role}`;
const image = `${site.url}profile-card.jpeg`;

export const metadata: Metadata = {
  title,
  description: site.description,
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: site.url,
    title,
    description: site.description,
    images: [{ url: image, width: 1080, height: 904, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: [image],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${inter.variable} h-full scroll-smooth antialiased`}>
      <body className="min-h-full flex flex-col bg-[#f6f5f4] text-[#000000] font-sans">
        {children}
      </body>
    </html>
  );
}

