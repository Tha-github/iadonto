import { product } from "@/config/product";
import { requestNonce } from "@/config/request-nonce";
import { homeUrl } from "@/config/site";
import { searchContent } from "@/content/search";

export async function SiteStructuredData() {
  const nonce = await requestNonce();
  const id = (fragment: string) => `${homeUrl}#${fragment}`;
  const organization = { "@id": id("organization") };
  const website = { "@id": id("website") };
  const service = { "@id": id("service") };
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization", ...organization, name: product.brand, url: homeUrl,
        ...(Object.keys(product.links.social).length > 0 && { sameAs: Object.values(product.links.social) }),
      },
      {
        "@type": "WebSite", ...website, name: product.brand, url: homeUrl,
        inLanguage: product.locale, publisher: organization,
      },
      {
        "@type": "WebPage", "@id": id("webpage"), url: homeUrl,
        name: searchContent.title, description: searchContent.description, inLanguage: product.locale,
        isPartOf: website, mainEntity: service,
      },
      {
        "@type": "Service", ...service, name: product.brand,
        serviceType: "Inteligência artificial e marketing digital para clínicas odontológicas",
        description: searchContent.description, provider: organization, url: homeUrl,
        audience: { "@type": "Audience", audienceType: "Dentistas e clínicas odontológicas" },
      }
    ],
  };

  return <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replaceAll("<", "\\u003c") }} />;
}
