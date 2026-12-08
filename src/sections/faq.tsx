import { FaqList } from "@/components/faq-list";
import { SectionHead } from "@/components/section-head";
import { Container } from "@/components/ui";
import { questions } from "@/content/commercial-offer";

export function Faq() {
  return (
    <section className="section section--panel section--tab faq" id="perguntas-frequentes" aria-labelledby="faq-title" tabIndex={-1}>
      <Container>
        <SectionHead id="faq-title" eyebrow="Dúvidas" title="Perguntas frequentes" accent="frequentes" />
        <FaqList questions={questions} name="iadonto-faq" />
      </Container>
    </section>
  );
}
