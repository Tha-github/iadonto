import { getImageProps } from "next/image";
import { DentalChairIllustration } from "@/components/dental-chair-illustration";
import { Icon } from "@/components/icon";
import { ButtonLink, Container, CtaLink, Eyebrow } from "@/components/ui";
import { product } from "@/config/product";
import { withBasePath } from "@/config/site";
import { landingContent } from "@/content/landing";

function HeroPhoto({ src, width, height, alt }: NonNullable<typeof landingContent.heroImage>) {
  const { props } = getImageProps({ src: withBasePath(src), width, height, alt, sizes: "(min-width: 64rem) 40vw, 90vw", quality: 80, priority: true });
  // A CSP bloqueia estilos em atributos; o enquadramento fica no CSS.
  const image = Object.fromEntries(Object.entries(props).filter(([name]) => name !== "style")) as Omit<typeof props, "style">;
  // eslint-disable-next-line @next/next/no-img-element -- props gerados por getImageProps
  return <img className="hero__photo" {...image} alt={alt} />;
}

export function Hero() {
  const { headline, description, commercialCta, demoCta, eyebrow } = landingContent.hero;
  const photo = landingContent.heroImage;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <Container className="hero__grid">
        <div className="hero__content">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 id="hero-title" className="title-display">{headline[0]} <em>{headline[1]}</em></h1>
          <p className="text-lead">{description}</p>
          <div className="hero__actions">
            <CtaLink href={product.links.whatsapp ?? "#investimento"}>{commercialCta}</CtaLink>
            <ButtonLink variant="secondary" href="#demonstracao">{demoCta}</ButtonLink>
          </div>
        </div>

        <div className="hero__visual">
          {photo ? <HeroPhoto {...photo} /> : <DentalChairIllustration />}
          <p className="hero__chip hero__chip--top" aria-hidden="true"><Icon name="clock" />Atendimento 24 horas</p>
          <p className="hero__chip hero__chip--bottom" aria-hidden="true"><Icon name="calendarCheck" />Avaliação no Google Agenda</p>
        </div>
      </Container>
    </section>
  );
}
