import { getImageProps } from "next/image";
import { DentistDemoModal } from "@/components/dentist-demo-modal";
import { FaqList } from "@/components/faq-list";
import { Icon, type IconName } from "@/components/icon";
import { SectionHead } from "@/components/section-head";
import { BadgeIcon, ButtonLink, Container, CtaLink, Eyebrow } from "@/components/ui";
import { dentistSitePlanBenefits, dentistSitePlans, dentistSiteQuestions } from "@/content/dentist-site";
import { withBasePath } from "@/config/site";

const journey = [
  { title: "Pesquisa", description: "“Implante dentário” no celular.", icon: "search" },
  { title: "Compara", description: "Abre os primeiros resultados.", icon: "report" },
  { title: "Decide", description: "Fica com o site que passa confiança.", icon: "check" },
  { title: "Chama", description: "Toca no WhatsApp e agenda.", icon: "chat" },
] satisfies { title: string; description: string; icon: IconName }[];

const benefits = [
  { title: "Design profissional", description: "Visual limpo, com a cara da sua clínica.", icon: "image" },
  { title: "Feito para celular", description: "Carrega rápido e se ajusta a qualquer tela.", icon: "phone" },
  { title: "WhatsApp em destaque", description: "Botão fixo e perguntas predefinidas para filtrar contatos. O atendimento por IA é um serviço separado.", icon: "chat" },
  { title: "SEO e AEO", description: "Estrutura semântica, títulos e respostas preparadas para busca e assistentes.", icon: "search" },
  { title: "Home e páginas de tratamento", description: "Páginas dedicadas a tratamentos como implante, clareamento e ortodontia, de acordo com o plano.", icon: "globe" },
  { title: "Privacidade e LGPD", description: "Aviso de privacidade e cuidado com os dados. A conformidade também depende das práticas da clínica.", icon: "shield" },
] satisfies { title: string; description: string; icon: IconName }[];

const process = [
  { title: "Conversa", description: "Você conta como funciona a clínica e quais tratamentos oferece." },
  { title: "Material", description: "Você envia logo, fotos e textos. Se precisar, ajudamos a escrever." },
  { title: "Primeira versão", description: "Você vê o site em um link de teste e pede ajustes." },
  { title: "Publicação", description: "Publicamos no domínio, com WhatsApp, SEO e AEO." },
];

const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function DemoPortrait() {
  const { props } = getImageProps({
    src: withBasePath("/assets/hero-clinica-sorriso-recorte.webp"),
    alt: "Retrato ilustrativo de uma mulher sorrindo",
    width: 611,
    height: 900,
    quality: 80,
    sizes: "(min-width: 64rem) 32vw, 40vw",
  });
  const image = Object.fromEntries(Object.entries(props).filter(([key]) => key !== "style")) as Omit<typeof props, "style">;
  // eslint-disable-next-line @next/next/no-img-element -- props gerados por getImageProps sem estilos inline
  return <img {...image} />;
}

function DentistHeroImage() {
  // eslint-disable-next-line @next/next/no-img-element -- imagem transparente usado como recorte editorial do banner
  return <img src={withBasePath("/assets/bannermobile.webp")} alt="Dentista sorrindo com instrumentos odontológicos" width={1152} height={1373} decoding="async" fetchPriority="high" />;
}

export function DentistSite({ whatsapp }: { whatsapp: string | null }) {
  const contactHref = (message: string) => whatsapp ? `${whatsapp}?text=${encodeURIComponent(message)}` : "#investimento";
  const contactLabel = "Quero meu site";
  const planLabel = "Quero este plano";
  return (
    <>
      <section className="hero dentist-hero" aria-labelledby="dentist-hero-title">
        <Container className="hero__grid">
          <div className="hero__content">
            <Eyebrow>Criação de sites odontológicos</Eyebrow>
            <h1 id="dentist-hero-title" className="title-display">Site para dentista que gera pacientes, <em>não só visitas.</em></h1>
            <p className="text-lead">Preço fixo a partir de R$ 500, sem mensalidade obrigatória. Pronto em até 7 dias úteis, rápido no celular e com botão de WhatsApp em destaque.</p>
          </div>
          <div className="dentist-hero__visual"><DentistHeroImage /></div>
          <div className="hero__actions"><CtaLink href="#investimento">Ver investimento</CtaLink><ButtonLink variant="secondary" href="#exemplo-site">Ver exemplo</ButtonLink></div>
        </Container>
      </section>

      <section className="section section--panel section--tab dentist-journey" aria-labelledby="dentist-journey-title">
        <Container>
          <SectionHead id="dentist-journey-title" eyebrow="Jornada do paciente" title="O paciente pesquisa antes de ligar." accent="antes de ligar.">
            <p className="text-lead">Ele procura o tratamento no Google, abre dois ou três sites e escolhe o que parece mais confiável. Se o seu é lento, quebra no celular ou não existe, a consulta pode ir para o concorrente.</p>
          </SectionHead>
          <ol className="dentist-steps" role="list">
            {journey.map(({ title, description, icon }) => <li key={title}><BadgeIcon name={icon} /><h3>{title}</h3><p className="text-body">{description}</p></li>)}
          </ol>
        </Container>
      </section>

      <section className="section dentist-benefits" aria-labelledby="dentist-benefits-title">
        <Container>
          <SectionHead id="dentist-benefits-title" eyebrow="Seu site odontológico" title="O que está incluído" accent="incluído" />
          <ul className="dentist-benefits__grid" role="list">
            {benefits.map(({ title, description, icon }) => <li key={title}><BadgeIcon name={icon} /><h3>{title}</h3><p className="text-body">{description}</p></li>)}
          </ul>
          <div className="section__cta"><CtaLink href={contactHref("Olá! Quero saber mais sobre o site odontológico.")} icon="whatsapp">{contactLabel}</CtaLink></div>
        </Container>
      </section>

      <section className="section section--panel section--tab" id="exemplo-site" aria-labelledby="dentist-example-title" tabIndex={-1}>
        <Container className="dentist-example">
          <SectionHead id="dentist-example-title" eyebrow="Demonstração" title="Veja como fica" accent="como fica" align="start">
            <p className="text-lead">Um exemplo de site de clínica: nome, tratamentos, localização e um caminho direto até o WhatsApp. Cada site leva o seu nome, suas cores e suas fotos.</p>
          </SectionHead>
          <DentistDemoModal
            action={<CtaLink href={contactHref("Olá! Quero um site para minha clínica odontológica.")} icon="whatsapp">{contactLabel}</CtaLink>}
            preview={<>
            <figcaption>
              <span className="dentist-browser__window" aria-hidden="true"><i /><i /><i /></span>
              <span className="dentist-browser__address">clinicasorriso.example</span>
              <span>Exemplo ilustrativo</span>
            </figcaption>
            <div className="dentist-browser__nav">
              <strong className="dentist-browser__brand"><Icon name="tooth" />Clínica Sorriso</strong>
              <div className="dentist-browser__menu"><span>Tratamentos</span><span>Especialidades</span><span>Sobre nós</span><span>Localização</span><span>Avaliação</span></div>
              <div className="dentist-browser__actions">
                <span><Icon name="location" />Nossa localização</span>
                <span className="dentist-browser__cta">Agendar <Icon name="arrow" /></span>
              </div>
            </div>
            <div className="dentist-browser__banner">
              <div className="dentist-browser__intro">
                <p className="dentist-browser__eyebrow">Odontologia especializada</p>
                <p className="dentist-browser__headline">Seu sorriso <em>alinhado com</em> qualidade<span>.</span></p>
                <p>Uma clínica odontológica preparada para cuidar do seu sorriso com atenção, tecnologia e conforto.</p>
                <span className="dentist-browser__cta">Agendar pelo WhatsApp <Icon name="whatsapp" /></span>
                <div className="dentist-browser__location">
                  <div className="dentist-browser__location-head"><Icon name="location" /><div><span>Nossa localização</span><strong>Encontre a Clínica Sorriso</strong></div></div>
                  <span className="dentist-browser__location-label">Sua cidade ou bairro</span>
                  <div className="dentist-browser__search"><span><Icon name="search" />Ex.: Centro, São Paulo</span><Icon name="arrow" /></div>
                  <p>Encontre um atendimento perto de você.</p>
                </div>
              </div>
              <div className="dentist-browser__portrait"><DemoPortrait /></div>
              <div className="dentist-browser__aside">
                <strong>Especialistas em ortodontia.</strong>
                <p>Atendimento personalizado para cuidar da saúde e da beleza do seu sorriso.</p>
              </div>
              <div className="dentist-browser__care">
                <div aria-hidden="true"><Icon name="person" /><Icon name="person" /><Icon name="person" /></div>
                <p><strong>Cuidado próximo</strong><br />Para toda a família</p>
              </div>
              <ul className="dentist-browser__services" role="list"><li>Implantes</li><li>Ortodontia</li><li>Clareamento</li></ul>
            </div>
            </>}
          />
        </Container>
      </section>

      <section className="section" aria-labelledby="dentist-process-title">
        <Container>
          <SectionHead id="dentist-process-title" eyebrow="Criação e publicação" title="Como funciona" accent="funciona">
            <p className="text-lead">O desenvolvimento e a publicação levam até sete dias úteis, com envio dos materiais e aprovação da clínica ao longo do processo.</p>
          </SectionHead>
          <ol className="dentist-steps dentist-steps--process" role="list">
            {process.map(({ title, description }) => <li key={title}><h3>{title}</h3><p className="text-body">{description}</p></li>)}
          </ol>
          <div className="section__cta"><CtaLink href={contactHref("Olá! Quero começar a criação do meu site odontológico.")} icon="whatsapp">{contactLabel}</CtaLink></div>
        </Container>
      </section>

      <section className="section section--panel section--tab" id="investimento" aria-labelledby="dentist-plans-title" tabIndex={-1}>
        <Container>
          <SectionHead id="dentist-plans-title" eyebrow="Investimento" title="Quanto custa" accent="custa">
            <p className="text-lead">Preço fixo, sem mensalidade obrigatória. Pague em 2x no Pix: metade na contratação e metade no mês seguinte.</p>
          </SectionHead>
          <ul className="dentist-plans" role="list">
            {dentistSitePlans.map((plan) => (
              <li className={`dentist-plan${"featured" in plan ? " dentist-plan--featured" : ""}`} id={`plano-${plan.id}`} key={plan.id}>
                {"featured" in plan && <span className="dentist-plan__badge">Mais escolhido</span>}
                <h3>{plan.label}</h3>
                <p className="dentist-plan__price">{money.format(plan.price)}</p>
                <p>2x de {money.format(plan.installment)} no Pix</p>
                <ul><li>Home</li><li>{plan.pages}</li>{dentistSitePlanBenefits.map((benefit) => <li key={benefit}>{benefit}</li>)}{"featured" in plan && <li>Ajuda para criar o Perfil da Empresa no Google</li>}</ul>
                <ButtonLink href={contactHref(`Olá! Tenho interesse no plano ${plan.label} para criação de um site odontológico.`)} aria-label={`${planLabel}: ${plan.label}`} variant={"featured" in plan ? "light" : "primary"}>{planLabel}</ButtonLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section faq" aria-labelledby="dentist-faq-title">
        <Container>
          <SectionHead id="dentist-faq-title" eyebrow="Dúvidas" title="Perguntas frequentes" accent="frequentes" />
          <FaqList name="dentist-site-faq" questions={dentistSiteQuestions} />
        </Container>
      </section>

      <section className="conversion" aria-labelledby="dentist-cta-title">
        <Container>
          <div className="conversion__panel">
            <h2 className="title-section" id="dentist-cta-title">Seu site <em>gerando pacientes</em></h2>
            <p className="dentist-final-cta__description">Quando alguém pesquisa um tratamento na sua região, seu site pode ser o primeiro contato com a clínica. Mostre os tratamentos que você oferece, transmita a confiança do seu atendimento e facilite o agendamento de uma avaliação pelo WhatsApp.</p>
            <CtaLink variant="light" href={contactHref("Olá! Quero um site para minha clínica odontológica.")} icon="whatsapp">{contactLabel}</CtaLink>
          </div>
        </Container>
      </section>
    </>
  );
}
