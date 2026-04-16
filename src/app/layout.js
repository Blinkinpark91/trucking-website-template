import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import siteConfig from "@/config/site"
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: `${siteConfig.companyName} | Reliable Freight Transportation`,
  description: "Professional trucking and freight transportation services across the United States. Dry van, refrigerated, flatbed and expedited freight."
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Footer />
        </body>
    </html>
  );
}
