"use client";

import { usePathname } from "next/navigation";
import { servicePages } from "@/config/service-pages";
import { CtaLink } from "./ui";

export function NavbarCommercialLink({ whatsapp }: { whatsapp: string | null }) {
  const pathname = usePathname();
  const page = servicePages.find(({ path, hasPricing }) => hasPricing && pathname.startsWith(path));
  const href = page ? `${page.path}#investimento` : (whatsapp ?? "/#como-funciona");
  const label = page || !whatsapp ? "Ver investimento" : "Fale com a IAdonto";

  return <CtaLink href={href} className="navbar__cta">{label}</CtaLink>;
}
