import type { FaqQuestion } from "@/components/faq-list";
import { dentistSitePage } from "@/config/service-pages";

export const dentistAdsQuestions: readonly FaqQuestion[] = [
  { question: "O que é tráfego pago?", answer: "É pagar para o anúncio da clínica aparecer para quem procura um dentista ou um tratamento. No Google Ads, o anúncio pode aparecer quando alguém da sua região pesquisa, por exemplo, por implante dentário." },
  { question: "Quem paga a verba dos anúncios?", answer: "A verba é paga pela clínica direto ao Google e não passa pela IAdonto. Você define quanto investir por dia e pode aumentar, reduzir ou pausar quando quiser." },
  { question: "Preciso ter um site para anunciar?", answer: "O anúncio precisa levar o paciente a uma página. Se a clínica ainda não tem site, a IAdonto também pode criar o seu.", link: { href: dentistSitePage.path, label: "Ver site para dentista" } },
  { question: "Vocês garantem quantos pacientes vão chegar?", answer: "Não. O resultado depende da procura na região, da concorrência, da verba, da página e do atendimento da clínica. Ninguém pode garantir um número de pacientes ou a primeira posição no Google." },
  { question: "Dentista pode anunciar no Google?", answer: "Sim. Os anúncios devem seguir as normas de publicidade do Conselho Federal de Odontologia e as políticas do Google. A clínica revisa os textos antes da publicação." },
  { question: "Os anúncios aparecem só na minha região?", answer: "A campanha é configurada para a área que a clínica atende, como bairros, cidade ou um raio em torno do consultório. O Google usa estimativas de localização, então pode haver pequenas variações." },
];

export const dentistAdsSearch = {
  title: "Tráfego Pago para Dentista: anúncios no Google Ads | IAdonto",
  description: "Google Ads para dentistas e clínicas odontológicas. Anúncios para pacientes da sua região, com o contato direto no WhatsApp da clínica.",
  alt: "IAdonto. Tráfego pago para dentista com anúncios no Google.",
};
