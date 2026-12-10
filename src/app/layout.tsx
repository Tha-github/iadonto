import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { GoogleAdsTag } from "@/components/google-ads-tag";
import { WhatsappFloat } from "@/components/whatsapp-float";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { product } from "@/config/product";
import { requestNonce } from "@/config/request-nonce";
import { allowIndexing } from "@/config/site";
import { themeBootstrap } from "@/config/theme";
import "@/styles/globals.css";

const manrope = localFont({
  src: "../fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: product.brand,
  metadataBase: new URL(product.domain),
  robots: { index: allowIndexing, follow: allowIndexing },
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const nonce = await requestNonce();
  return (
    <html lang={product.locale} data-theme="light" className={manrope.variable} suppressHydrationWarning>
      <head><script nonce={nonce} dangerouslySetInnerHTML={{ __html: themeBootstrap }} /><GoogleAdsTag nonce={nonce} /></head>
      <body>
        <a className="skip-link" href="#inicio">Pular para o conteúdo</a>
        <Navbar />
        {children}
        <Footer />
        <WhatsappFloat />
      </body>
    </html>
  );
}
