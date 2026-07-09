import { Inter, Roboto } from "next/font/google";
import Script from "next/script";
import Navbar from "@/shared/Navbar";
import Footer from "@/shared/Footer";

import "./globals.css";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

const robotoSerif = Roboto({
  variable: "--font-roboto-serif",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://crestastaffing.com"),
  title: "Cresta Staffing",
  description:
    "Cresta Staffing is a staffing agency that helps you find the right job or the right candidate.",
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="T3i4onJ7zNI125NMzb06r0fMTtU5H_Yz7fFrDmRYtoQ" />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-YBT329XPB1"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YBT329XPB1');
          `}
        </Script>
      </head>
      <body className={`${interSans.variable} ${robotoSerif.variable}`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
