import { DemoChat } from "@/components/demo-chat";
import { FaqList } from "@/components/faq-list";
import { Icon, type IconName } from "@/components/icon";
import { SectionHead } from "@/components/section-head";
import { BadgeIcon, ButtonLink, Container, CtaLink, Eyebrow } from "@/components/ui";
import { withBasePath } from "@/config/site";
import { clinicJourney } from "@/content/clinic-journey";
import { dentistAiQuestions } from "@/content/dentist-ai";

const journey = [
  { title: "Mensagem", description: "O paciente chama no WhatsApp, a qualquer hora.", icon: "chat" },
  { title: "Resposta", description: "A IA responde na hora e tira as dúvidas.", icon: "clock" },
  { title: "Agendamento", description: "Escolhe o horário e a avaliação vai para o Google Agenda.", icon: "calendarCheck" },
  { title: "Lembrete", description: "Recebe um lembrete antes da avaliação.", icon: "bell" },
] satisfies { title: string; description: string; icon: IconName }[];

const limits = [
  { title: "Só assuntos administrativos", description: "Horários, endereço, disponibilidade e agendamento. Dúvidas clínicas ficam com a equipe.", icon: "shield" },
  { title: "Equipe sempre por perto", description: "Quando a conversa precisa de uma pessoa, a IA encaminha para a clínica.", icon: "person" },
  { title: "WhatsApp exclusivo", description: "A IA atende em um número próprio, separado do WhatsApp da recepção.", icon: "phone" },
] satisfies { title: string; description: string; icon: IconName }[];

const process = [
  { title: "Conversa", description: "Você conta como a clínica atende, os horários e os tratamentos." },
  { title: "Configuração", description: "Preparamos as respostas da IA e as regras de agendamento." },
  { title: "Conexão", description: "Ligamos a IA ao WhatsApp exclusivo e ao Google Agenda da clínica." },
  { title: "IA no ar", description: "Você testa as respostas e libera o atendimento para os pacientes." },
];

export function DentistAi({ whatsapp }: { whatsapp: string | null }) {
  const contactHref = (message: string) => whatsapp ? `${whatsapp}?text=${encodeURIComponent(message)}` : "#exemplo-conversa";
  const contactLabel = "Quero a IA na minha clínica";
  return (
    <>
      <section className="hero dentist-hero" aria-labelledby="ai-hero-title">
        <Container className="hero__grid">
          <div className="hero__content">
            <Eyebrow>IA no WhatsApp para dentistas</Eyebrow>
            <h1 id="ai-hero-title" className="title-display">Sua clínica responde no WhatsApp <em>24 horas por dia.</em></h1>
            <p className="text-lead">Uma inteligência artificial atende os pacientes, tira dúvidas administrativas, entende áudios e agenda avaliações no Google Agenda, mesmo fora do expediente.</p>
          </div>
          <div className="dentist-hero__visual">
            {/* eslint-disable-next-line @next/next/no-img-element -- imagem transparente usada como recorte editorial do banner */}
            <img src={withBasePath("/assets/bannermobile.webp")} alt="Dentista sorrindo com instrumentos odontológicos" width={1152} height={1373} decoding="async" fetchPriority="high" />
          </div>
          <div className="hero__actions"><CtaLink href={contactHref("Olá! Quero saber mais sobre a IA no WhatsApp para minha clínica.")} icon="whatsapp">{contactLabel}</CtaLink><ButtonLink variant="secondary" href="#exemplo-conversa">Ver exemplo</ButtonLink></div>
        </Container>
      </section>

      <section className="section section--panel section--tab dentist-journey" aria-labelledby="ai-journey-title">
        <Container>
          <SectionHead id="ai-journey-title" eyebrow="Jornada do paciente" title="Da mensagem à avaliação marcada." accent="avaliação marcada.">
            <p className="text-lead">Quem manda mensagem e espera muito pela resposta procura outra clínica. Com a IA, ninguém fica sem retorno.</p>
          </SectionHead>
          <ol className="dentist-steps" role="list">
            {journey.map(({ title, description, icon }) => <li key={title}><BadgeIcon name={icon} /><h3>{title}</h3><p className="text-body">{description}</p></li>)}
          </ol>
        </Container>
      </section>

      <section className="section dentist-benefits" aria-labelledby="ai-benefits-title">
        <Container>
          <SectionHead id="ai-benefits-title" eyebrow="Funcionalidades" title="O que a IA faz pela clínica" accent="pela clínica" />
          <ul className="dentist-benefits__grid" role="list">
            {clinicJourney.features.items.map(({ title, text, icon }) => <li key={title}><BadgeIcon name={icon} /><h3>{title}</h3><p className="text-body">{text}</p></li>)}
          </ul>
          <div className="section__cta"><CtaLink href={contactHref("Olá! Quero a IA no WhatsApp para atender os pacientes da minha clínica.")} icon="whatsapp">{contactLabel}</CtaLink></div>
        </Container>
      </section>

      <section className="section section--panel section--tab whatsapp-demo" id="exemplo-conversa" aria-labelledby="ai-demo-title" tabIndex={-1}>
        <Container>
          <div className="demo-layout">
            <SectionHead id="ai-demo-title" eyebrow="Demonstração" title="Veja uma conversa com a IA." accent="com a IA." align="start" className="demo-layout__head">
              <p className="text-lead">Um paciente da Clínica Sorriso pergunta sobre horários, e a IA conduz o agendamento da avaliação. A sua IA fala com o nome, os horários e o jeito da sua clínica.</p>
              <p className="demo-layout__note"><Icon name="shield" />Conversa ilustrativa, sem dados reais de pacientes.</p>
            </SectionHead>
            <figure className="phone" aria-labelledby="ai-phone-title">
              <div className="phone__screen">
                <div className="phone__status" aria-hidden="true"><span>9:41</span><span className="phone__island" /><span className="phone__signal"><i /><i /><i /></span></div>
                <figcaption className="phone__chat-header">
                  <Icon name="arrow" className="phone__back" />
                  <span className="phone__avatar" aria-hidden="true">CS</span>
                  <span className="phone__contact"><strong id="ai-phone-title">Clínica Sorriso</strong><span>Simulação ilustrativa</span></span>
                </figcaption>
                <DemoChat />
              </div>
            </figure>
            <div className="demo-layout__cta"><CtaLink href={contactHref("Olá! Vi o exemplo de conversa e quero a IA no WhatsApp da minha clínica.")} icon="whatsapp">{contactLabel}</CtaLink></div>
          </div>
        </Container>
      </section>

      <section className="section dentist-benefits" aria-labelledby="ai-limits-title">
        <Container>
          <SectionHead id="ai-limits-title" eyebrow="Segurança" title="A IA sabe até onde ir" accent="até onde ir">
            <p className="text-lead">A IA cuida da rotina. Os pacientes continuam com a equipe da clínica quando precisam.</p>
          </SectionHead>
          <ul className="dentist-benefits__grid" role="list">
            {limits.map(({ title, description, icon }) => <li key={title}><BadgeIcon name={icon} /><h3>{title}</h3><p className="text-body">{description}</p></li>)}
          </ul>
        </Container>
      </section>

      <section className="section section--panel section--tab" aria-labelledby="ai-process-title">
        <Container>
          <SectionHead id="ai-process-title" eyebrow="Da conversa à IA no ar" title="Como funciona" accent="funciona">
            <p className="text-lead">Você conta como a clínica funciona. Nós preparamos a IA e você aprova antes de ela atender os pacientes.</p>
          </SectionHead>
          <ol className="dentist-steps dentist-steps--process" role="list">
            {process.map(({ title, description }) => <li key={title}><h3>{title}</h3><p className="text-body">{description}</p></li>)}
          </ol>
          <div className="section__cta"><CtaLink href={contactHref("Olá! Quero começar a usar a IA no WhatsApp na minha clínica.")} icon="whatsapp">{contactLabel}</CtaLink></div>
        </Container>
      </section>

      <section className="section faq" aria-labelledby="ai-faq-title">
        <Container>
          <SectionHead id="ai-faq-title" eyebrow="Dúvidas" title="Perguntas frequentes" accent="frequentes" />
          <FaqList name="dentist-ai-faq" questions={dentistAiQuestions} />
        </Container>
      </section>

      <section className="conversion" aria-labelledby="ai-cta-title">
        <Container>
          <div className="conversion__panel">
            <h2 className="title-section" id="ai-cta-title">Nenhuma mensagem <em>sem resposta</em></h2>
            <p className="dentist-final-cta__description">Enquanto a equipe cuida de quem está na cadeira, a IA responde quem chama no WhatsApp e agenda a avaliação.</p>
            <CtaLink variant="light" href={contactHref("Olá! Quero a IA no WhatsApp para minha clínica odontológica.")} icon="whatsapp">{contactLabel}</CtaLink>
          </div>
        </Container>
      </section>
    </>
  );
}
