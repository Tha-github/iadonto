import Link from "next/link";
import { product } from "@/config/product";
import { servicePages } from "@/config/service-pages";
import { landingContent } from "@/content/landing";
import { Container, CtaLink, TextLink } from "./ui";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

function NavLinks() {
  return (
    <ul className="nav-links">
      {landingContent.navigation.map(({ id, label }) => (
        <li key={id}><TextLink href={`/#${id}`}>{label}</TextLink></li>
      ))}
      {servicePages.map(({ path, label }) => <li key={path}><TextLink href={path}>{label}</TextLink></li>)}
    </ul>
  );
}

function CommercialLink() {
  const whatsapp = product.links.whatsapp;
  return (
    <CtaLink href={whatsapp ?? "/#investimento"} className="navbar__cta">
      {whatsapp ? "Fale com a IAdonto" : "Ver investimento"}
    </CtaLink>
  );
}

export function Navbar() {
  return (
    <header className="site-header">
      <Container className="navbar">
        <Link className="wordmark" href="/#inicio" prefetch={false}><Logo /></Link>
        <nav className="desktop-nav" aria-label="Navegação principal"><NavLinks /></nav>
        <div className="navbar__actions">
          <ThemeToggle />
          <div className="desktop-action"><CommercialLink /></div>
          <MobileMenu>
            <Container>
              <nav aria-label="Navegação principal"><NavLinks /></nav>
              <CommercialLink />
            </Container>
          </MobileMenu>
        </div>
      </Container>
    </header>
  );
}
