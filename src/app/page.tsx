import type { Metadata } from "next";
import { requestNonce } from "@/config/request-nonce";
import { SiteStructuredData } from "@/components/site-structured-data";
import { product } from "@/config/product";
import { homeUrl } from "@/config/site";
import { searchContent } from "@/content/search";
import { Hero } from "@/sections/hero";
import { ClinicChallenges } from "@/sections/clinic-challenges";
import { ClinicProcess } from "@/sections/clinic-process";
import { ClinicFeatures } from "@/sections/clinic-features";
import { DigitalPresence } from "@/sections/digital-presence";
import { MonthlyReport } from "@/sections/monthly-report";
import { Faq } from "@/sections/faq";
import { Conversion } from "@/sections/conversion";

export const metadata: Metadata = {
  title: searchContent.title,
  description: searchContent.description,
  alternates: { canonical: homeUrl },
  openGraph: {
    type: "website",
    url: homeUrl,
    siteName: product.brand,
    locale: "pt_BR",
    title: searchContent.title,
    description: searchContent.description,
  },
  twitter: {
    card: "summary_large_image",
    title: searchContent.title,
    description: searchContent.description,
    images: [{ url: "/opengraph-image", alt: searchContent.shareAlt }],
  },
};

const googleTag = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-18534935387');`;
const whatsappConversion = String.raw`document.addEventListener('click', function (e) {
  if ((location.pathname.replace(/\/$/, '') || '/') !== '/') return;
  var link = e.target.closest && e.target.closest('a[href*="wa.me"]');
  if (!link || typeof gtag !== 'function') return;
  gtag('event', 'conversion', {
    send_to: 'AW-18534935387/emw0CIaRjc0dENvWkoZF',
    value: 1.0,
    currency: 'BRL'
  });
}, true);`;

export default async function HomePage() {
  const nonce = await requestNonce();
  return (
    <>
      {/* eslint-disable-next-line @next/next/next-script-for-ga -- código oficial do Google Ads, restrito a esta rota */}
      <script async nonce={nonce} src="https://www.googletagmanager.com/gtag/js?id=AW-18534935387" />
      <script nonce={nonce} dangerouslySetInnerHTML={{ __html: googleTag }} />
    <main id="inicio" tabIndex={-1}>
      <SiteStructuredData />
      <Hero />
      <ClinicChallenges />
      <ClinicProcess />
      <ClinicFeatures />
      <DigitalPresence />
      <MonthlyReport />
      <Faq />
      <Conversion />
    </main>
      <script nonce={nonce} dangerouslySetInnerHTML={{ __html: whatsappConversion }} />
    </>
  );
}
