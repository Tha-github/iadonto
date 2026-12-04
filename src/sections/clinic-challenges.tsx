import { SectionHead } from "@/components/section-head";
import { BadgeIcon, Container } from "@/components/ui";
import { clinicJourney } from "@/content/clinic-journey";

export function ClinicChallenges() {
  const { title, introduction, conclusion, items } = clinicJourney.challenges;

  return (
    <section className="section section--panel section--tab clinic-challenges" aria-labelledby="clinic-challenges-title">
      <span className="section__medallion" aria-hidden="true" />
      <Container>
        <SectionHead id="clinic-challenges-title" eyebrow="Desafios da recepção" title={title} accent="enquanto está atendendo outros?">
          <p className="text-lead">{introduction}</p>
        </SectionHead>
        <ul className="pillar-grid" role="list">
          {items.map(({ icon, title, text }) => (
            <li className="pillar" key={title}>
              <BadgeIcon name={icon} className="pillar__badge" />
              <h3>{title}</h3>
              <p className="text-body">{text}</p>
            </li>
          ))}
        </ul>
        <p className="section__conclusion">{conclusion}</p>
      </Container>
    </section>
  );
}
