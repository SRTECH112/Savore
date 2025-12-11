import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Savoré | Elegant Dining Experience",
  description: "Experience the finest dining at Savoré. Modern cuisine with a touch of luxury. Book your table for an unforgettable culinary journey.",
  keywords: ["restaurant", "fine dining", "luxury dining", "modern cuisine", "reservations"],
  openGraph: {
    title: "Savoré | Elegant Dining Experience",
    description: "Experience the finest dining at Savoré. Modern cuisine with a touch of luxury.",
    url: "https://savore-restaurant.vercel.app",
    siteName: "Savoré",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Savoré | Elegant Dining Experience",
    description: "Experience the finest dining at Savoré. Modern cuisine with a touch of luxury.",
    images: ["https://savore-restaurant.vercel.app/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${lato.variable} antialiased bg-savore-off-white text-savore-charcoal flex flex-col min-h-screen`}
      >
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
