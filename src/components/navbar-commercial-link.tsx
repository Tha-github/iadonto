"use client";

import { usePathname } from "next/navigation";
import { CtaLink } from "./ui";

export function NavbarCommercialLink({ whatsapp }: { whatsapp: string | null }) {
  const pathname = usePathname();
  const isDentistSite = pathname.startsWith("/site-para-dentista");
  const href = isDentistSite ? "/site-para-dentista#investimento" : (whatsapp ?? "/#investimento");
  const label = isDentistSite || !whatsapp ? "Ver investimento" : "Fale com a IAdonto";

  return <CtaLink href={href} className="navbar__cta">{label}</CtaLink>;
}
