import { googleAds } from "@/config/google-ads";
import { product } from "@/config/product";
import { googleAdsBootstrap } from "@/utils/google-ads";

// Sem GOOGLE_ADS_ID, nada é carregado.
export function GoogleAdsTag({ nonce }: { nonce: string | undefined }) {
  if (!googleAds) return null;
  return (
    <>
      <script async nonce={nonce} src={`https://www.googletagmanager.com/gtag/js?id=${googleAds.id}`} />
      <script nonce={nonce} dangerouslySetInnerHTML={{ __html: googleAdsBootstrap(googleAds, product.links.whatsapp) }} />
    </>
  );
}
