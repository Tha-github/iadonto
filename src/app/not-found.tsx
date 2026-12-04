import type { Metadata } from "next";
import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Página não encontrada | IAdonto",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="inicio" tabIndex={-1} className="section section--panel">
      <Container className="section-head">
        <h1 className="title-section">Página não encontrada</h1>
        <p className="text-lead">Este endereço não está disponível. Volte ao início para conhecer a IAdonto.</p>
        <div><ButtonLink href="/">Voltar ao início</ButtonLink></div>
      </Container>
    </main>
  );
}
