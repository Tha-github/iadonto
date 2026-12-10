import { Icon } from "@/components/icon";
import { SectionHead } from "@/components/section-head";
import { BadgeIcon, Container } from "@/components/ui";
import { presenceChannels } from "@/content/commercial-details";

// Representações gráficas das entregas. São decorativas e não exibem dados nem resultados.
const visuals = {
  "Site profissional": (
    <div className="channel-art channel-art--site" aria-hidden="true">
      <div className="channel-art__browser"><i /><i /><i /><span /></div>
      <div className="channel-art__page"><b /><span /><span /><em /></div>
      <div className="channel-art__profile"><Icon name="location" /><span /><span /></div>
    </div>
  ),
  "Google Meu Negócio": (
    <div className="channel-art channel-art--content" aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => <span key={index} />)}
    </div>
  ),
  "Inteligência artificial": (
    <div className="channel-art channel-art--ads" aria-hidden="true">
      <div className="channel-art__ad"><span className="channel-art__avatar" /><span /><b /><em><Icon name="chat" /></em></div>
    </div>
  ),
  "Google Ads": (
    <div className="channel-art channel-art--ads" aria-hidden="true">
      <div className="channel-art__ad"><span className="channel-art__avatar" /><span /><b /><em><Icon name="megaphone" /></em></div>
    </div>
  ),
} as const;

const badges = { "Site profissional": "globe", "Google Meu Negócio": "location", "Inteligência artificial": "chat", "Google Ads": "megaphone" } as const;

export function DigitalPresence() {
  return (
    <section className="section section--band section--tab digital-presence" id="presenca-digital" aria-labelledby="digital-presence-title">
      <Container>
        <SectionHead id="digital-presence-title" eyebrow="Presença e aquisição" title="Site, Google e IA trabalhando juntos." accent="trabalhando juntos.">
          <p className="text-lead">A IAdonto reúne quatro frentes comerciais: site profissional, Google Meu Negócio (Perfil da Empresa no Google), inteligência artificial no WhatsApp e Google Ads para atrair potenciais pacientes da região.</p>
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
          <strong>Do Google ao WhatsApp</strong><br />
          O site, o Google Meu Negócio e os anúncios direcionam os interessados ao WhatsApp exclusivo, onde a inteligência artificial atende e agenda avaliações.
        </p>
      </Container>
    </section>
  );
}
