import { getImageProps } from "next/image";
import { ClinicSorrisoHero } from "@/components/clinic-sorriso-hero";
import { Icon } from "@/components/icon";
import { withBasePath } from "@/config/site";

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

export function ClinicSorrisoPreview() {
  return (
    <>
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
      <ClinicSorrisoHero
        title="p"
        image={<DemoPortrait />}
        actions={<><span className="demo-hero__cta">Agendar pelo WhatsApp<Icon name="whatsapp" /></span><span className="demo-hero__link">Ver tratamentos</span></>}
      />
    </>
  );
}
