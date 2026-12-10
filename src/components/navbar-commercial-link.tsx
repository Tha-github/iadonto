"use client";

import { usePathname } from "next/navigation";
import { product } from "@/config/product";
import { CtaLink } from "./ui";

export function NavbarCommercialLink() {
  const pathname = usePathname();
  const isDentistSite = pathname.startsWith("/site-para-dentista");
  const whatsapp = product.links.whatsapp;
  const href = isDentistSite ? "/site-para-dentista#investimento" : (whatsapp ?? "/#investimento");
  const label = isDentistSite || !whatsapp ? "Ver investimento" : "Fale com a IAdonto";

  return <CtaLink href={href} className="navbar__cta">{label}</CtaLink>;
}
