import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Van Vogt Custom Construction",
  description:
    "Van Vogt Custom Construction builds decks, stairs, railings, roofs, flooring and custom cabinets in the wider Puget Sound area. Quality craftsmanship, honest pricing. Free estimates.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased md:bg-[url("/background_house.jpg")] bg-cover`}
    >
      <body className="min-h-full flex flex-col w-full mx-0 md:w-[70vw] lg:w-[80vw] md:mx-auto">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
