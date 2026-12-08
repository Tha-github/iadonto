import Link from "next/link";
import { product } from "@/config/product";
import { servicePages } from "@/config/service-pages";
import { landingContent } from "@/content/landing";
import { Icon } from "./icon";
import { Logo } from "./logo";
import { Container, CtaLink, TextLink } from "./ui";

export function Footer() {
  const { whatsapp, social, privacyPolicy, terms } = product.links;
  const socialLinks = Object.entries(social);
  const legalLinks = [
    privacyPolicy && { href: privacyPolicy, label: "Política de privacidade" },
    terms && { href: terms, label: "Termos de uso" },
  ].filter((link) => !!link);

  return (
    <footer className="site-footer">
      <div className="site-footer__body">
        <a className="site-footer__top" href="#inicio" aria-label="Voltar ao início"><Icon name="chevronDown" /></a>
        <Container>
          <div className="site-footer__grid">
            <div className="site-footer__brand">
              <Link className="site-footer__badge" href="/#inicio" prefetch={false}><Logo decorative /><span>{product.brand}</span></Link>
              <p>{landingContent.description}</p>
              <CtaLink href={whatsapp ?? "/#investimento"} variant="light">{whatsapp ? "Fale com a IAdonto" : "Ver investimento"}</CtaLink>
            </div>
            <nav aria-label="Navegação do rodapé">
              <h2>Explore</h2>
              <ul role="list">
                {landingContent.navigation.map(({ id, label }) => <li key={id}><TextLink href={`/#${id}`}>{label}</TextLink></li>)}
                <li><TextLink href="/#demonstracao">Demonstração</TextLink></li>
                {servicePages.map(({ path, label }) => <li key={path}><TextLink href={path}>{label}</TextLink></li>)}
              </ul>
            </nav>
            {(whatsapp || socialLinks.length > 0) && (
              <div id="contato" tabIndex={-1}>
                <h2>Contato comercial</h2>
                <ul role="list">
                  {whatsapp && <li><TextLink href={whatsapp}><Icon name="chat" />WhatsApp comercial</TextLink></li>}
                  {socialLinks.map(([label, href]) => <li key={label}><TextLink href={href}>{label}</TextLink></li>)}
                </ul>
              </div>
            )}
          </div>
          <div className="site-footer__legal">
            <p>© {product.brand}. Todos os direitos reservados.</p>
            {legalLinks.length > 0 && (
              <ul role="list">
                {legalLinks.map(({ href, label }) => <li key={label}><TextLink href={href}>{label}</TextLink></li>)}
              </ul>
            )}
          </div>
        </Container>
      </div>
    </footer>
  );
}
