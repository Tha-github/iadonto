import { Icon } from "@/components/icon";
import { SectionHead } from "@/components/section-head";
import { Container, CtaLink } from "@/components/ui";
import { clinicJourney } from "@/content/clinic-journey";
import { product } from "@/config/product";
import { landingContent } from "@/content/landing";

export function ClinicFeatures() {
  const { title, introduction, items } = clinicJourney.features;

  return (
    <section className="section section--panel section--tab clinic-features" id="funcionalidades" aria-labelledby="clinic-features-title" tabIndex={-1}>
      <Container className="features-layout">
        <div className="features-layout__aside">
          <SectionHead id="clinic-features-title" eyebrow="Funcionalidades" title={title} accent="mesmo quando você não está." align="start">
            <p className="text-lead">{introduction}</p>
            <CtaLink href={product.links.whatsapp ?? "#como-funciona"}>{landingContent.hero.commercialCta}</CtaLink>
          </SectionHead>
        </div>
        <ul className="feature-list" role="list">
          {items.map(({ icon, title, text }) => (
            <li key={title}>
              <span className="feature-list__icon" aria-hidden="true"><Icon name={icon} /></span>
              <div>
                <h3>{title}</h3>
                <p className="text-body">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
