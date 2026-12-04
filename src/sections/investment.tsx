import { Icon } from "@/components/icon";
import { SectionHead } from "@/components/section-head";
import { Container, CtaLink } from "@/components/ui";
import { product } from "@/config/product";
import { dailyAdsPrice, monthlyPrice, planDeliverables } from "@/content/commercial-offer";
import { landingContent } from "@/content/landing";

export function Investment() {
  const whatsapp = product.links.whatsapp;

  return (
    <section className="section section--band section--tab investment" id="investimento" aria-labelledby="investment-title" tabIndex={-1}>
      <Container>
        <SectionHead id="investment-title" eyebrow="Investimento" title="Uma solução completa para o crescimento da sua clínica." accent="crescimento da sua clínica." />
        <div className="plan">
          <div className="plan__price">
            <p className="plan__label">Mensalidade IAdonto</p>
            <p className="plan__amount"><strong>{monthlyPrice}</strong> <span>por mês</span></p>
            <ul className="plan__conditions" role="list">
              <li><Icon name="check" /><span>Investimento em anúncios a partir de <strong>{dailyAdsPrice} por dia</strong>, além da mensalidade.</span></li>
              <li><Icon name="check" /><span>Tarifas do WhatsApp cobradas diretamente pela Meta, com valores variáveis conforme o uso.</span></li>
              <li><Icon name="check" /><span>Sem taxa de implantação.</span></li>
              <li><Icon name="check" /><span>Sem fidelidade com multa.</span></li>
            </ul>
            {whatsapp && <CtaLink href={whatsapp} variant="light">{landingContent.hero.commercialCta}</CtaLink>}
          </div>
          <div className="plan__deliverables">
            <h3>O que está incluído na mensalidade</h3>
            <ul className="ring-list" role="list">
              {planDeliverables.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
