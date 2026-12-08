import type { Metadata } from "next";
import { requestNonce } from "@/config/request-nonce";
import { product } from "@/config/product";
import { dentistSitePage } from "@/config/service-pages";
import { homeUrl } from "@/config/site";
import { dentistSitePlans, dentistSiteSearch } from "@/content/dentist-site";
import { DentistSite } from "@/sections/dentist-site";
import "./dentist-site.css";

const canonical = new URL(dentistSitePage.path, homeUrl).href;
const { title, description, alt } = dentistSiteSearch;

export const metadata: Metadata = {
  title, description,
  alternates: { canonical },
  openGraph: { title, description, type: "website", url: canonical, siteName: product.brand, locale: "pt_BR" },
  twitter: { title, description, card: "summary_large_image", images: [{ url: `${canonical}/opengraph-image`, alt }] },
};

const organizationId = `${homeUrl}#organization`;
const serviceId = `${canonical}#service`;
const breadcrumbId = `${canonical}#breadcrumb`;
const offerIds = dentistSitePlans.map(({ id }) => ({ "@id": `${canonical}#plano-${id}` }));
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": organizationId, name: product.brand, url: homeUrl },
    { "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: title, description, inLanguage: product.locale, isPartOf: { "@id": `${homeUrl}#website` }, mainEntity: { "@id": serviceId }, breadcrumb: { "@id": breadcrumbId } },
    { "@type": "Service", "@id": serviceId, name: "Criação de site para dentista", description, provider: { "@id": organizationId }, offers: offerIds, audience: { "@type": "Audience", audienceType: "Dentistas e clínicas odontológicas" } },
    ...dentistSitePlans.map(({ label, price }, index) => ({
      "@type": "Offer", ...offerIds[index], url: offerIds[index]["@id"], name: label, price, priceCurrency: "BRL", itemOffered: { "@id": serviceId },
    })),
    { "@type": "BreadcrumbList", "@id": breadcrumbId, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: homeUrl },
      { "@type": "ListItem", position: 2, name: dentistSitePage.label, item: canonical },
    ] },
  ],
};

export default async function DentistSitePage() {
  const nonce = await requestNonce();
  return (
    <main id="inicio" className="dentist-site" tabIndex={-1}>
      <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replaceAll("<", "\\u003c") }} />
      <DentistSite whatsapp={product.links.whatsapp} />
    </main>
  );
}
