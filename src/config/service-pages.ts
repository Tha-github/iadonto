// navLabel: nome curto no menu superior. hasPricing: a página tem a seção #investimento, destino do botão do menu.
export const dentistSitePage = { path: "/site-para-dentista", label: "Site para Dentista", navLabel: "Site", hasPricing: true } as const;
export const dentistAdsPage = { path: "/trafego-pago-para-dentista", label: "Tráfego Pago para Dentista", navLabel: "Tráfego Pago", hasPricing: false } as const;
export const dentistAiPage = { path: "/ia-no-whatsapp-para-dentista", label: "IA no WhatsApp para Dentista", navLabel: "IA no WhatsApp", hasPricing: false } as const;
export const servicePages = [dentistSitePage, dentistAdsPage, dentistAiPage];
