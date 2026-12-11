import Link from "next/link";
import { product } from "@/config/product";
import { dentistSitePage } from "@/config/service-pages";
import { landingContent } from "@/content/landing";
import { Container, TextLink } from "./ui";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { NavbarCommercialLink } from "./navbar-commercial-link";
import { ThemeToggle } from "./theme-toggle";

// O menu superior só comporta uma página de serviço. As demais ficam no rodapé.
const headerPages = [dentistSitePage];

function NavLinks() {
  return (
    <ul className="nav-links">
      {landingContent.navigation.map(({ id, label }) => (
        <li key={id}><TextLink href={`/#${id}`}>{label}</TextLink></li>
      ))}
      {headerPages.map(({ path, label }) => <li key={path}><TextLink href={path}>{label}</TextLink></li>)}
    </ul>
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
          <div className="desktop-action"><NavbarCommercialLink whatsapp={product.links.whatsapp} /></div>
          <MobileMenu>
            <Container>
              <nav aria-label="Navegação principal"><NavLinks /></nav>
              <NavbarCommercialLink whatsapp={product.links.whatsapp} />
            </Container>
          </MobileMenu>
        </div>
      </Container>
    </header>
  );
}
