import { Container, CtaLink } from "@/components/ui";
import { product } from "@/config/product";
import { landingContent } from "@/content/landing";

export function Conversion() {
  return (
    <section className="section section--panel conversion" aria-labelledby="conversion-title">
      <Container>
        <div className="conversion__panel">
          <h2 className="title-section" id="conversion-title">
            Enquanto sua clínica cuida dos pacientes, <em>a IAdonto cuida das novas oportunidades.</em>
          </h2>
          <CtaLink href={product.links.whatsapp ?? "#como-funciona"} variant="light">{landingContent.hero.commercialCta}</CtaLink>
        </div>
      </Container>
    </section>
  );
}
