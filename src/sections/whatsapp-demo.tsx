import { DemoChat } from "@/components/demo-chat";
import { Icon } from "@/components/icon";
import { SectionHead } from "@/components/section-head";
import { Container, CtaLink } from "@/components/ui";
import { product } from "@/config/product";

export function WhatsAppDemo() {
  const demoUrl = product.links.whatsappDemo;

  return (
    <section className="section section--panel section--tab whatsapp-demo" id="demonstracao" aria-labelledby="whatsapp-demo-title" tabIndex={-1}>
      <Container>
        <div className="demo-layout">
          <SectionHead id="whatsapp-demo-title" eyebrow="Demonstração" title="Experimente antes de contratar." accent="Experimente" align="start" className="demo-layout__head">
            <p className="text-lead">No WhatsApp de demonstração, você pode conversar com a inteligência artificial como se fosse paciente da Clínica Sorriso. Pergunte sobre horários e veja como a IA conduz o agendamento de uma avaliação.</p>
            <p className="demo-layout__note"><Icon name="shield" />A conversa no celular é uma simulação ilustrativa, sem dados reais de pacientes.</p>
          </SectionHead>

          <figure className="phone" aria-labelledby="demo-phone-title">
            <div className="phone__screen">
              <div className="phone__status" aria-hidden="true"><span>9:41</span><span className="phone__island" /><span className="phone__signal"><i /><i /><i /></span></div>
              <figcaption className="phone__chat-header">
                <Icon name="arrow" className="phone__back" />
                <span className="phone__avatar" aria-hidden="true">CS</span>
                <span className="phone__contact">
                  <strong id="demo-phone-title">Clínica Sorriso</strong>
                  <span>Simulação ilustrativa</span>
                </span>
              </figcaption>
              <DemoChat />
            </div>
          </figure>

          <div className="demo-layout__cta">
            {demoUrl ? (
              <CtaLink href={demoUrl}>Abrir demonstração no WhatsApp</CtaLink>
            ) : (
              <p className="whatsapp-demo__availability">O WhatsApp da demonstração ainda não está disponível.</p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
