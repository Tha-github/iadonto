import { Icon } from "./icon";
import { TextLink } from "./ui";

export type FaqQuestion = { question: string; answer: string; link?: { href: string; label: string } };

export function FaqList({ questions, name }: { questions: readonly FaqQuestion[]; name: string }) {
  return (
    <div className="faq__questions">
      {questions.map(({ question, answer, link }) => (
        <details className="faq__item" name={name} key={question}>
          <summary>{question}<span className="faq__toggle" aria-hidden="true"><Icon name="plus" /></span></summary>
          <div className="faq__answer">
            <p className="text-body">{answer}</p>
            {link && <TextLink href={link.href}>{link.label}</TextLink>}
          </div>
        </details>
      ))}
    </div>
  );
}
