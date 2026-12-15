import { FaqList } from "@/components/faq-list";
import { Icon, type IconName } from "@/components/icon";
import { SectionHead } from "@/components/section-head";
import { BadgeIcon, ButtonLink, Container, CtaLink, Eyebrow } from "@/components/ui";
import { withBasePath } from "@/config/site";
import { dentistAdsQuestions } from "@/content/dentist-ads";

const journey = [
  { title: "Pesquisa", description: "“Dentista perto de mim” no Google.", icon: "search" },
  { title: "Encontra", description: "Vê o anúncio da sua clínica.", icon: "megaphone" },
  { title: "Clica", description: "Conhece o tratamento na sua página.", icon: "check" },
  { title: "Chama", description: "Toca no WhatsApp e agenda.", icon: "chat" },
] satisfies { title: string; description: string; icon: IconName }[];

const benefits = [
  { title: "Google Ads ou Meta Ads", description: "Campanha no Google ou no Instagram e Facebook. Escolhemos com você a melhor opção.", icon: "megaphone" },
  { title: "Anúncios na sua região", description: "A verba fica concentrada na área que você atende.", icon: "location" },
  { title: "Palavras-chave certas", description: "Buscas de quem já procura um dentista ou um tratamento.", icon: "search" },
  { title: "Textos dos anúncios", description: "Claros, diretos e revisados por você antes de publicar.", icon: "report" },
  { title: "Contato pelo WhatsApp", description: "O caminho do anúncio até a conversa é curto.", icon: "chat" },
  { title: "Verba sob seu controle", description: "Você paga direto ao Google ou à Meta e decide quanto investir.", icon: "shield" },
] satisfies { title: string; description: string; icon: IconName }[];

const process = [
  { title: "Conversa", description: "Você conta quais tratamentos quer divulgar e qual região atende." },
  { title: "Planejamento", description: "Escolhemos as palavras-chave e escrevemos os anúncios." },
  { title: "Aprovação", description: "Você revisa os textos e define a verba por dia." },
  { title: "Campanha no ar", description: "Publicamos os anúncios e os contatos chegam no seu WhatsApp." },
];

export function DentistAds({ whatsapp }: { whatsapp: string | null }) {
  const contactHref = (message: string) => whatsapp ? `${whatsapp}?text=${encodeURIComponent(message)}` : "#exemplo-anuncio";
  const contactLabel = "Quero anunciar";
  return (
    <>
      <section className="hero dentist-hero" aria-labelledby="ads-hero-title">
        <Container className="hero__grid">
          <div className="hero__content">
            <Eyebrow>Google Ads e Meta Ads para dentistas</Eyebrow>
            <h1 id="ads-hero-title" className="title-display">Tráfego pago para dentista: apareça para quem <em>já procura você.</em></h1>
            <p className="text-lead">Anúncios no Google Ads ou no Meta Ads (Instagram e Facebook) para pacientes da sua região. O contato chega direto no WhatsApp da clínica.</p>
          </div>
          <div className="dentist-hero__visual">
            {/* eslint-disable-next-line @next/next/no-img-element -- imagem transparente usada como recorte editorial do banner */}
            <img src={withBasePath("/assets/bannermobile.webp")} alt="Dentista sorrindo com instrumentos odontológicos" width={1152} height={1373} decoding="async" fetchPriority="high" />
          </div>
          <div className="hero__actions"><CtaLink href={contactHref("Olá! Quero saber mais sobre tráfego pago para dentista.")} icon="whatsapp">{contactLabel}</CtaLink><ButtonLink variant="secondary" href="#exemplo-anuncio">Ver exemplo</ButtonLink></div>
        </Container>
      </section>

      <section className="section section--panel section--tab dentist-journey" aria-labelledby="ads-journey-title">
        <Container>
          <SectionHead id="ads-journey-title" eyebrow="Jornada do paciente" title="Quem pesquisa já quer resolver." accent="já quer resolver.">
            <p className="text-lead">O paciente com dor ou vontade de melhorar o sorriso vai ao Google. Se a sua clínica não aparece, ele encontra outra.</p>
          </SectionHead>
          <ol className="dentist-steps" role="list">
            {journey.map(({ title, description, icon }) => <li key={title}><BadgeIcon name={icon} /><h3>{title}</h3><p className="text-body">{description}</p></li>)}
          </ol>
        </Container>
      </section>

      <section className="section dentist-benefits" aria-labelledby="ads-benefits-title">
        <Container>
          <SectionHead id="ads-benefits-title" eyebrow="Sua campanha" title="O que está incluído" accent="incluído" />
          <ul className="dentist-benefits__grid" role="list">
            {benefits.map(({ title, description, icon }) => <li key={title}><BadgeIcon name={icon} /><h3>{title}</h3><p className="text-body">{description}</p></li>)}
          </ul>
          <div className="section__cta"><CtaLink href={contactHref("Olá! Quero saber mais sobre tráfego pago para dentista.")} icon="whatsapp">{contactLabel}</CtaLink></div>
        </Container>
      </section>

      <section className="section section--panel section--tab" id="exemplo-anuncio" aria-labelledby="ads-example-title" tabIndex={-1}>
        <Container className="dentist-example">
          <SectionHead id="ads-example-title" eyebrow="Demonstração" title="Veja como aparece" accent="como aparece" align="start">
            <p className="text-lead">O paciente pesquisa o tratamento, encontra o anúncio da clínica e chama no WhatsApp. O seu leva o nome, os tratamentos e a região da sua clínica.</p>
          </SectionHead>
          <figure className="ads-demo">
            <figcaption>Exemplo ilustrativo de busca</figcaption>
            <p className="ads-demo__search"><Icon name="search" />implante dentário perto de mim</p>
            <div className="ads-demo__ad">
              <p className="ads-demo__tag">Patrocinado</p>
              <p className="ads-demo__site"><span><Icon name="tooth" /></span>clinicasorriso.example</p>
              <p className="ads-demo__title">Implante dentário no seu bairro</p>
              <p className="ads-demo__text">Conheça a Clínica Sorriso e agende sua avaliação pelo WhatsApp.</p>
              <ul role="list"><li>Agendar avaliação</li><li>Tratamentos</li><li>Como chegar</li></ul>
            </div>
            <div className="ads-demo__result" aria-hidden="true"><i /><i /><i /></div>
            <p className="ads-demo__message"><Icon name="whatsapp" /><span>Olá! Vi o anúncio e quero agendar uma avaliação.</span></p>
          </figure>
          <div className="dentist-example__actions">
            <CtaLink href={contactHref("Olá! Quero anunciar minha clínica odontológica no Google.")} icon="whatsapp">{contactLabel}</CtaLink>
          </div>
        </Container>
      </section>

      <section className="section" aria-labelledby="ads-process-title">
        <Container>
          <SectionHead id="ads-process-title" eyebrow="Da conversa ao anúncio" title="Como funciona" accent="funciona">
            <p className="text-lead">Você cuida dos pacientes. Nós cuidamos da campanha, com a sua aprovação antes de publicar.</p>
          </SectionHead>
          <ol className="dentist-steps dentist-steps--process" role="list">
            {process.map(({ title, description }) => <li key={title}><h3>{title}</h3><p className="text-body">{description}</p></li>)}
          </ol>
          <div className="section__cta"><CtaLink href={contactHref("Olá! Quero começar uma campanha de anúncios para minha clínica.")} icon="whatsapp">{contactLabel}</CtaLink></div>
        </Container>
      </section>

      <section className="section section--panel section--tab faq" aria-labelledby="ads-faq-title">
        <Container>
          <SectionHead id="ads-faq-title" eyebrow="Dúvidas" title="Perguntas frequentes" accent="frequentes" />
          <FaqList name="dentist-ads-faq" questions={dentistAdsQuestions} />
        </Container>
      </section>

      <section className="conversion" aria-labelledby="ads-cta-title">
        <Container>
          <div className="conversion__panel">
            <h2 className="title-section" id="ads-cta-title">Sua clínica <em>em destaque</em></h2>
            <p className="dentist-final-cta__description">Hoje alguém na sua região vai pesquisar por um dentista. Coloque a sua clínica entre as opções e receba o contato direto no WhatsApp.</p>
            <CtaLink variant="light" href={contactHref("Olá! Quero anunciar minha clínica odontológica no Google ou no Instagram.")} icon="whatsapp">{contactLabel}</CtaLink>
          </div>
        </Container>
      </section>
    </>
  );
}
