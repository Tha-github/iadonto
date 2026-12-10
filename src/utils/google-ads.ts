export type GoogleAds = { id: string; sendTo: string | null };

export function googleAdsConfig(id: string | undefined, label: string | undefined): GoogleAds | null {
  const tagId = id?.trim();
  const conversionLabel = label?.trim();
  if (!tagId) {
    if (conversionLabel) throw new Error("GOOGLE_ADS_CONVERSION_LABEL exige GOOGLE_ADS_ID.");
    return null;
  }
  if (!/^AW-\d{6,15}$/.test(tagId)) throw new Error("GOOGLE_ADS_ID deve ter o formato AW-123456789.");
  if (conversionLabel && !/^[\w-]{6,64}$/.test(conversionLabel)) {
    throw new Error("GOOGLE_ADS_CONVERSION_LABEL deve conter só o rótulo, sem o ID e sem a barra.");
  }
  return { id: tagId, sendTo: conversionLabel ? `${tagId}/${conversionLabel}` : null };
}

// Os valores interpolados são validados em googleAdsConfig e whatsappLink.
export function googleAdsBootstrap({ id, sendTo }: GoogleAds, whatsapp: string | null) {
  const tag = `window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag("js", new Date());
gtag("config", "${id}");`;
  if (!sendTo || !whatsapp) return tag;
  // Conta só cliques no WhatsApp comercial. O número da demonstração fica fora.
  return `${tag}
document.addEventListener("click", function (event) {
  var link = event.target instanceof Element && event.target.closest("a[href]");
  if (!link || link.href.split("?")[0] !== "${whatsapp}") return;
  gtag("event", "conversion", { send_to: "${sendTo}", transport_type: "beacon" });
});`;
}
