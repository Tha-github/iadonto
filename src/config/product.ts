import { whatsappLink } from "../utils/whatsapp-link";
import { approvedHttpsLink } from "../utils/approved-link";
import { pricing } from "./pricing.mjs";
import { siteOrigin } from "./site";

type ProductConfig = {
  brand: string;
  domain: string;
  locale: "pt-BR";
  pricing: typeof pricing;
  business: {
    legalName: string | null;
    cnpj: string | null;
    email: string | null;
    phone: string | null;
  };
  links: {
    whatsapp: string | null;
    whatsappDemo: string | null;
    social: Readonly<Record<string, string>>;
    privacyPolicy: string | null;
    terms: string | null;
  };
};

const productConfig: ProductConfig = {
  brand: "IAdonto",
  domain: siteOrigin,
  locale: "pt-BR",
  pricing,
  business: { legalName: null, cnpj: null, email: null, phone: null },
  links: {
    whatsapp: whatsappLink(process.env.WHATSAPP_COMMERCIAL_NUMBER, "WHATSAPP_COMMERCIAL_NUMBER"),
    whatsappDemo: whatsappLink(process.env.WHATSAPP_DEMO_NUMBER, "WHATSAPP_DEMO_NUMBER"),
    // Preencha apenas com perfis oficiais e URLs jurídicas aprovadas.
    social: {},
    privacyPolicy: null,
    terms: null,
  },
};

const { links } = productConfig;

export const product: ProductConfig = {
  ...productConfig,
  links: {
    ...links,
    social: Object.fromEntries(Object.entries(links.social).map(([label, href]) => [label, approvedHttpsLink(href)])),
    privacyPolicy: links.privacyPolicy && approvedHttpsLink(links.privacyPolicy),
    terms: links.terms && approvedHttpsLink(links.terms),
  },
};
