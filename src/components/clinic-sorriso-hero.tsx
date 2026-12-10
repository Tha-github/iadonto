import type { ReactNode } from "react";
import { Icon } from "./icon";

const services = ["Implantes", "Ortodontia", "Clareamento"];

// Banner da Clínica Sorriso, usado na prévia da página e no site demonstrativo.
export function ClinicSorrisoHero({ title: Title, titleId, image, actions }: { title: "h1" | "p"; titleId?: string; image: ReactNode; actions: ReactNode }) {
  return (
    <div className="demo-hero">
      <div className="demo-hero__inner">
        <div className="demo-hero__copy">
          <p className="demo-hero__eyebrow">Odontologia especializada</p>
          <Title className="demo-hero__title" id={titleId}>Seu sorriso <em>alinhado com qualidade.</em></Title>
          <p className="demo-hero__lead">Uma clínica odontológica preparada para cuidar do seu sorriso com atenção, tecnologia e conforto.</p>
          <div className="demo-hero__actions">{actions}</div>
          <ul className="demo-hero__services" role="list" aria-label="Tratamentos apresentados na demonstração">
            {services.map((service) => <li key={service}><Icon name="check" />{service}</li>)}
          </ul>
        </div>
        <div className="demo-hero__portrait">{image}</div>
      </div>
    </div>
  );
}
