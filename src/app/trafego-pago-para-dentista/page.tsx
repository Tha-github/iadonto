import type { Metadata } from "next";
import { requestNonce } from "@/config/request-nonce";
import { product } from "@/config/product";
import { dentistAdsPage } from "@/config/service-pages";
import { homeUrl } from "@/config/site";
import { dentistAdsOffer, dentistAdsSearch } from "@/content/dentist-ads";
import { DentistAds } from "@/sections/dentist-ads";

const canonical = new URL(dentistAdsPage.path, homeUrl).href;
const { title, description, alt } = dentistAdsSearch;

export const metadata: Metadata = {
  title, description,
  alternates: { canonical },
  openGraph: { title, description, type: "website", url: canonical, siteName: product.brand, locale: "pt_BR" },
  twitter: { title, description, card: "summary_large_image", images: [{ url: `${canonical}/opengraph-image`, alt }] },
};

const organizationId = `${homeUrl}#organization`;
const serviceId = `${canonical}#service`;
const breadcrumbId = `${canonical}#breadcrumb`;
const offerId = `${canonical}#campanha`;
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": organizationId, name: product.brand, url: homeUrl },
    { "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: title, description, inLanguage: product.locale, isPartOf: { "@id": `${homeUrl}#website` }, mainEntity: { "@id": serviceId }, breadcrumb: { "@id": breadcrumbId } },
    { "@type": "Service", "@id": serviceId, name: "Tráfego pago para dentista", description, provider: { "@id": organizationId }, offers: { "@id": offerId }, audience: { "@type": "Audience", audienceType: "Dentistas e clínicas odontológicas" } },
    { "@type": "Offer", "@id": offerId, url: offerId, name: "Campanha de Google Ads", description: "Valor por campanha. A verba dos anúncios é paga à parte, direto ao Google.", price: dentistAdsOffer.campaign, priceCurrency: "BRL", itemOffered: { "@id": serviceId } },
    { "@type": "BreadcrumbList", "@id": breadcrumbId, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: homeUrl },
      { "@type": "ListItem", position: 2, name: dentistAdsPage.label, item: canonical },
    ] },
  ],
};

export default async function DentistAdsPage() {
  const nonce = await requestNonce();
  return (
    <main id="inicio" className="dentist-site" tabIndex={-1}>
      <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replaceAll("<", "\\u003c") }} />
      <DentistAds whatsapp={product.links.whatsapp} />
    </main>
  );
}
