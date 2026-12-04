import { Icon } from "@/components/icon";
import { SectionHead } from "@/components/section-head";
import { BadgeIcon, Container } from "@/components/ui";
import { presenceChannels } from "@/content/commercial-details";

// Representações gráficas das entregas. São decorativas e não exibem dados nem resultados.
const visuals = {
  "Presença digital": (
    <div className="channel-art channel-art--site" aria-hidden="true">
      <div className="channel-art__browser"><i /><i /><i /><span /></div>
      <div className="channel-art__page"><b /><span /><span /><em /></div>
      <div className="channel-art__profile"><Icon name="location" /><span /><span /></div>
    </div>
  ),
  "Conteúdo": (
    <div className="channel-art channel-art--content" aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => <span key={index} />)}
    </div>
  ),
  "Anúncios": (
    <div className="channel-art channel-art--ads" aria-hidden="true">
      <div className="channel-art__ad"><span className="channel-art__avatar" /><span /><b /><em><Icon name="chat" /></em></div>
    </div>
  ),
} as const;

const badges = { "Presença digital": "globe", "Conteúdo": "image", "Anúncios": "megaphone" } as const;

export function DigitalPresence() {
  return (
    <section className="section section--band section--tab digital-presence" id="presenca-digital" aria-labelledby="digital-presence-title">
      <Container>
        <SectionHead id="digital-presence-title" eyebrow="Presença digital" title="Sua clínica preparada para ser encontrada." accent="para ser encontrada.">
          <p className="text-lead">O trabalho começa antes da primeira mensagem. A estratégia de marketing digital para clínicas odontológicas inclui preparar os canais da clínica e criar anúncios para atrair potenciais pacientes da região.</p>
        </SectionHead>
        <ul className="channel-grid" role="list">
          {presenceChannels.map(({ title, items }) => (
            <li className="channel-card" key={title}>
              <div className="channel-card__visual">
                {visuals[title as keyof typeof visuals]}
                <BadgeIcon name={badges[title as keyof typeof badges]} className="channel-card__badge" />
              </div>
              <h3>{title}</h3>
              <ul className="ring-list" role="list">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </li>
          ))}
        </ul>
        <p className="section__conclusion">
          <strong>WhatsApp exclusivo da IA</strong><br />
          Os canais de presença digital e os anúncios levam os interessados ao mesmo WhatsApp, onde a inteligência artificial atende e agenda avaliações.
        </p>
      </Container>
    </section>
  );
}
