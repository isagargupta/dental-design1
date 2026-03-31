import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { BookingProvider } from "@/components/BookingContext";
import BookingModal from "@/components/BookingModal";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lumina Dental | Advanced Cosmetic & Implant Dentistry",
  description: "Experience the pinnacle of modern cosmetic dentistry. We combine advanced AI technology, luxury comfort, and world-class expertise to transform your smile.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <LanguageProvider>
          <BookingProvider>
            <Preloader />
            <CustomCursor />
            {children}
            <BookingModal />
          </BookingProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
