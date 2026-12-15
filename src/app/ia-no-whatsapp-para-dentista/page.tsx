import type { Metadata } from "next";
import { requestNonce } from "@/config/request-nonce";
import { product } from "@/config/product";
import { dentistAiPage } from "@/config/service-pages";
import { homeUrl } from "@/config/site";
import { dentistAiSearch } from "@/content/dentist-ai";
import { DentistAi } from "@/sections/dentist-ai";

const canonical = new URL(dentistAiPage.path, homeUrl).href;
const { title, description, alt } = dentistAiSearch;

export const metadata: Metadata = {
  title, description,
  alternates: { canonical },
  openGraph: { title, description, type: "website", url: canonical, siteName: product.brand, locale: "pt_BR" },
  twitter: { title, description, card: "summary_large_image", images: [{ url: `${canonical}/opengraph-image`, alt }] },
};

const organizationId = `${homeUrl}#organization`;
const serviceId = `${canonical}#service`;
const breadcrumbId = `${canonical}#breadcrumb`;
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": organizationId, name: product.brand, url: homeUrl },
    { "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: title, description, inLanguage: product.locale, isPartOf: { "@id": `${homeUrl}#website` }, mainEntity: { "@id": serviceId }, breadcrumb: { "@id": breadcrumbId } },
    { "@type": "Service", "@id": serviceId, name: "IA no WhatsApp para dentista", description, provider: { "@id": organizationId }, audience: { "@type": "Audience", audienceType: "Dentistas e clínicas odontológicas" } },
    { "@type": "BreadcrumbList", "@id": breadcrumbId, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: homeUrl },
      { "@type": "ListItem", position: 2, name: dentistAiPage.label, item: canonical },
    ] },
  ],
};

const googleTag = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-18534935387');`;
const whatsappConversion = String.raw`document.addEventListener('click', function (e) {
  if (location.pathname.replace(/\/$/, '') !== '/ia-no-whatsapp-para-dentista') return;
  var link = e.target.closest && e.target.closest('a[href*="wa.me"]');
  if (!link || typeof gtag !== 'function') return;
  gtag('event', 'conversion', {
    send_to: 'AW-18534935387/MgUiCImRjc0dENvWkoZF',
    value: 1.0,
    currency: 'BRL'
  });
}, true);`;

export default async function DentistAiPage() {
  const nonce = await requestNonce();
  return (
    <>
      {/* eslint-disable-next-line @next/next/next-script-for-ga -- código oficial do Google Ads, restrito a esta rota */}
      <script async nonce={nonce} src="https://www.googletagmanager.com/gtag/js?id=AW-18534935387" />
      <script nonce={nonce} dangerouslySetInnerHTML={{ __html: googleTag }} />
    <main id="inicio" className="dentist-site" tabIndex={-1}>
      <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replaceAll("<", "\\u003c") }} />
      <DentistAi whatsapp={product.links.whatsapp} />
    </main>
      <script nonce={nonce} dangerouslySetInnerHTML={{ __html: whatsappConversion }} />
    </>
  );
}
