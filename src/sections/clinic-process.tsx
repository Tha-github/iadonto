import { SectionHead } from "@/components/section-head";
import { Container, CtaLink } from "@/components/ui";
import { clinicJourney } from "@/content/clinic-journey";
import { product } from "@/config/product";
import { landingContent } from "@/content/landing";

export function ClinicProcess() {
  const { title, introduction, steps } = clinicJourney.process;

  return (
    <section className="section section--band section--tab clinic-process" id="como-funciona" aria-labelledby="clinic-process-title" tabIndex={-1}>
      <Container>
        <div className="process-layout">
          <SectionHead id="clinic-process-title" eyebrow="Passo a passo" title={title} accent="Da primeira mensagem" align="start" className="process-layout__head">
            <p className="text-lead">{introduction}</p>
            <CtaLink href={product.links.whatsapp ?? "#como-funciona"}>{landingContent.hero.commercialCta}</CtaLink>
          </SectionHead>
          <ol className="process-steps" role="list">
            {steps.map(({ title, text }, index) => (
              <li className="step-card" key={title}>
                <span className="badge-icon step-card__badge" aria-hidden="true">{index + 1}</span>
                <h3>{title}</h3>
                <p className="text-body">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
