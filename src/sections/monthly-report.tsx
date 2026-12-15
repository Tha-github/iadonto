import { SectionHead } from "@/components/section-head";
import { BadgeIcon, Container, CtaLink } from "@/components/ui";
import { monthlyReportExample as example } from "@/content/commercial-details";
import { product } from "@/config/product";
import { landingContent } from "@/content/landing";

const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const highlights = [
  { label: "Investimento", value: money.format(example.investment), source: "Valor registrado no período" },
  { label: "Avaliações agendadas", value: example.evaluations, source: "Total registrado nos agendamentos" },
  { label: "Receita estimada", value: money.format(example.treatments * example.averageTreatmentValue), source: `Tratamentos informados × ${money.format(example.averageTreatmentValue)} de ticket médio` },
];
const details = [
  { label: "Contatos recebidos", value: example.contacts, source: "Total registrado no WhatsApp" },
  { label: "Contatos fora do expediente", value: example.afterHoursContacts, source: "Incluídos no total de contatos" },
  { label: "Custo por avaliação", value: money.format(example.investment / example.evaluations), source: "Investimento ÷ avaliações agendadas" },
  { label: "Tratamentos fechados", value: example.treatments, source: "Informados pela clínica" },
];

export function MonthlyReport() {
  return (
    <section className="section section--band section--tab monthly-report" id="relatorios" aria-labelledby="monthly-report-title">
      <Container className="report-layout">
        <SectionHead id="monthly-report-title" eyebrow="Relatórios" title="Saiba o que seu investimento está gerando." accent="está gerando." align="start">
          <p className="text-lead">Sua clínica recebe um relatório mensal pelo WhatsApp, com investimento, contatos e agendamentos reunidos na mesma mensagem.</p>
          <p className="text-body">A clínica informa quantos tratamentos fechou. Quando também informa o valor da receita, o relatório o apresenta como dado informado. Se houver apenas o número de tratamentos e um ticket médio, a receita aparece identificada como estimativa.</p>
          <CtaLink href={product.links.whatsapp ?? "#como-funciona"}>{landingContent.hero.commercialCta}</CtaLink>
        </SectionHead>
        <figure className="report-card" aria-labelledby="report-example-title">
          <figcaption className="report-card__header">
            <BadgeIcon name="report" />
            <span className="report-card__title"><strong id="report-example-title">Relatório mensal</strong><span>Enviado pelo WhatsApp</span></span>
            <span className="report-card__tag">Exemplo ilustrativo</span>
          </figcaption>
          <dl className="report-card__highlights">
            {highlights.map(({ label, value, source }) => (
              <div key={label}><dt>{label}</dt><dd className="report-card__value">{value}</dd><dd className="report-card__source">{source}</dd></div>
            ))}
          </dl>
          <dl className="report-card__rows">
            {details.map(({ label, value, source }) => (
              <div key={label}><dt>{label}</dt><dd className="report-card__value">{value}</dd><dd className="report-card__source">{source}</dd></div>
            ))}
          </dl>
          <p className="report-card__note">Valores fictícios para ilustrar o formato da mensagem.</p>
        </figure>
      </Container>
    </section>
  );
}
