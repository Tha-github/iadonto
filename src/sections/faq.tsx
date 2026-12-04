import { Icon } from "@/components/icon";
import { SectionHead } from "@/components/section-head";
import { Container, TextLink } from "@/components/ui";
import { questions } from "@/content/commercial-offer";

export function Faq() {
  return (
    <section className="section section--panel section--tab faq" id="perguntas-frequentes" aria-labelledby="faq-title" tabIndex={-1}>
      <Container>
        <SectionHead id="faq-title" eyebrow="Dúvidas" title="Perguntas frequentes" accent="frequentes" />
        <div className="faq__questions">
          {questions.map(({ question, answer, link }) => (
            <details className="faq__item" name="iadonto-faq" key={question}>
              <summary>{question}<span className="faq__toggle" aria-hidden="true"><Icon name="plus" /></span></summary>
              <div className="faq__answer">
                <p className="text-body">{answer}</p>
                {link && <TextLink href={link.href}>{link.label}</TextLink>}
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
