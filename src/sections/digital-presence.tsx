import Image from "next/image";
import { ClinicSorrisoHero } from "@/components/clinic-sorriso-hero";
import { withBasePath } from "@/config/site";
import "@/styles/demo-hero.css";
import { Icon } from "@/components/icon";
import { SectionHead } from "@/components/section-head";
import { BadgeIcon, Container } from "@/components/ui";
import { presenceChannels } from "@/content/commercial-details";

const visuals = {
  "Site profissional": (
    <div className="preview preview-site">
      <div className="preview-brand"><Icon name="tooth" /> Clínica Sorriso</div>
      <ClinicSorrisoHero
        title="p"
        image={<Image unoptimized src={withBasePath("/assets/hero-clinica-sorriso-recorte.webp")} alt="" width={320} height={420} />}
        actions={<span className="demo-hero__cta">Agendar pelo WhatsApp<Icon name="whatsapp" /></span>}
      />
    </div>
  ),
  "Google Meu Negócio": (
    <div className="preview preview-profile">
      <div className="preview-photos">
        {["equipe", "consulta"].map((photo) => (
          <Image key={photo} unoptimized src={withBasePath(`/assets/demo-${photo}.jpg`)} width={240} height={120} alt="" />
        ))}
      </div>
      <strong>Clínica Sorriso</strong>
      <div>Clínica odontológica · Centro</div>
      <div><b>Aberto</b> · Fecha às 18h</div>
      <div className="preview-links">
        <span><Icon name="phone" />Ligar</span>
        <span><Icon name="location" />Rotas</span>
        <span><Icon name="globe" />Site</span>
      </div>
    </div>
  ),
  "Inteligência artificial": (
    <div className="preview preview-chat">
      <div className="preview-brand"><Icon name="whatsapp" /> Clínica Sorriso</div>
      <div>Olá! Tem horário amanhã?</div>
      <div>Oi! Temos às 10h e às 14h. Qual você prefere?</div>
      <div>às 14h, por favor.</div>
    </div>
  ),
  "Google Ads": (
    <div className="preview preview-ad">
      <b>Patrocinado</b>
      <div className="preview-brand"><Icon name="tooth" /><div>Clínica Sorriso<small>clinicasorriso.example</small></div></div>
      <strong>Dentista no Centro | Clínica Sorriso</strong>
      <div>Conheça nossos tratamentos e agende sua avaliação pelo WhatsApp.</div>
      <div className="preview-sitelinks">Tratamentos · Como chegar</div>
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
              <div className="channel-card__visual" aria-hidden="true">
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
