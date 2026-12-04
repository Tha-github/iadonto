import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteStructuredData } from "@/components/site-structured-data";
import { product } from "@/config/product";
import { homeUrl } from "@/config/site";
import { searchContent } from "@/content/search";
import { Hero } from "@/sections/hero";
import { ClinicChallenges } from "@/sections/clinic-challenges";
import { ClinicProcess } from "@/sections/clinic-process";
import { ClinicFeatures } from "@/sections/clinic-features";
import { DigitalPresence } from "@/sections/digital-presence";
import { WhatsAppDemo } from "@/sections/whatsapp-demo";
import { MonthlyReport } from "@/sections/monthly-report";
import { ClinicSimulator } from "@/sections/clinic-simulator";
import { Investment } from "@/sections/investment";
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

export default function HomePage() {
  return (
    <main id="inicio" tabIndex={-1}>
      <SiteStructuredData />
      <Hero />
      <ClinicChallenges />
      <ClinicProcess />
      <ClinicFeatures />
      <DigitalPresence />
      <WhatsAppDemo />
      <MonthlyReport />
      <Suspense><ClinicSimulator /></Suspense>
      <Investment />
      <Faq />
      <Conversion />
    </main>
  );
}
