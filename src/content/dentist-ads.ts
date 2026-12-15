import type { FaqQuestion } from "@/components/faq-list";
import { dentistSitePage } from "@/config/service-pages";

export const dentistAdsQuestions: readonly FaqQuestion[] = [
  { question: "O que é tráfego pago?", answer: "É pagar para o anúncio da clínica aparecer para quem procura um dentista ou um tratamento. No Google Ads, o anúncio pode aparecer quando alguém da sua região pesquisa, por exemplo, por implante dentário." },
  { question: "Está incluso Google Ads ou Meta Ads?", answer: "Sim. A campanha pode ser no Google Ads, para quem pesquisa um dentista ou tratamento, ou no Meta Ads, com anúncios no Instagram e no Facebook para pessoas da sua região. Escolhemos com você a melhor opção para a clínica." },
  { question: "Quem paga a verba dos anúncios?", answer: "A verba é paga pela clínica direto ao Google ou à Meta e não passa pela IAdonto. Você define quanto investir por dia e pode aumentar, reduzir ou pausar quando quiser." },
  { question: "Preciso ter um site para anunciar?", answer: "No Google Ads, o anúncio precisa levar o paciente a uma página. No Meta Ads, ele pode levar direto ao WhatsApp. Se a clínica ainda não tem site, a IAdonto também pode criar o seu.", link: { href: dentistSitePage.path, label: "Ver site para dentista" } },
  { question: "Vocês garantem quantos pacientes vão chegar?", answer: "Não. O resultado depende da procura na região, da concorrência, da verba, da página e do atendimento da clínica. Ninguém pode garantir um número de pacientes ou a primeira posição no Google." },
  { question: "Dentista pode anunciar no Google e no Instagram?", answer: "Sim. Os anúncios devem seguir as normas de publicidade do Conselho Federal de Odontologia e as políticas do Google e da Meta. A clínica revisa os textos antes da publicação." },
  { question: "Os anúncios aparecem só na minha região?", answer: "A campanha é configurada para a área que a clínica atende, como bairros, cidade ou um raio em torno do consultório. As plataformas usam estimativas de localização, então pode haver pequenas variações." },
];

export const dentistAdsSearch = {
  title: "Tráfego Pago para Dentista: Google Ads ou Meta Ads | IAdonto",
  description: "Google Ads ou Meta Ads para dentistas e clínicas odontológicas. Anúncios no Google, Instagram ou Facebook para pacientes da sua região, com o contato direto no WhatsApp da clínica.",
  alt: "IAdonto. Tráfego pago para dentista com Google Ads ou Meta Ads.",
};
