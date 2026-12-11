import type { FaqQuestion } from "@/components/faq-list";
import { dentistSitePage } from "@/config/service-pages";

// Gestão de uma campanha. A verba é paga pela clínica direto ao Google.
export const dentistAdsOffer = { campaign: 397, dailyBudget: 20 } as const;

export const dentistAdsCampaignItems = [
  "Uma campanha no Google Ads",
  "Pesquisa das palavras-chave",
  "Criação dos textos dos anúncios",
  "Anúncios na região da clínica",
  "Filtro de buscas sem interesse",
  "Contato direto pelo WhatsApp",
] as const;

export const dentistAdsBudgetItems = [
  "Você paga direto ao Google",
  "O valor não passa pela IAdonto",
  "Você define quanto investir por dia",
  "Pode aumentar, reduzir ou pausar",
] as const;

export const dentistAdsQuestions: readonly FaqQuestion[] = [
  { question: "Quanto custa o tráfego pago para dentista?", answer: "A IAdonto cobra R$ 397 por campanha. A verba dos anúncios é separada: começa em R$ 20 por dia e é paga por você direto ao Google Ads." },
  { question: "O que é tráfego pago?", answer: "É pagar para o anúncio da clínica aparecer para quem procura um dentista ou um tratamento. No Google Ads, o anúncio pode aparecer quando alguém da sua região pesquisa, por exemplo, por implante dentário." },
  { question: "A verba do anúncio está incluída nos R$ 397?", answer: "Não. Os R$ 397 são o trabalho da IAdonto na campanha. A verba é paga direto ao Google. Com R$ 20 por dia, são cerca de R$ 600 em 30 dias." },
  { question: "Preciso ter um site para anunciar?", answer: "O anúncio precisa levar o paciente a uma página. Se a clínica ainda não tem site, a IAdonto também pode criar o seu.", link: { href: dentistSitePage.path, label: "Ver site para dentista" } },
  { question: "Vocês garantem quantos pacientes vão chegar?", answer: "Não. O resultado depende da procura na região, da concorrência, da verba, da página e do atendimento da clínica. Ninguém pode garantir um número de pacientes ou a primeira posição no Google." },
  { question: "Dentista pode anunciar no Google?", answer: "Sim. Os anúncios devem seguir as normas de publicidade do Conselho Federal de Odontologia e as políticas do Google. A clínica revisa os textos antes da publicação." },
  { question: "Os anúncios aparecem só na minha região?", answer: "A campanha é configurada para a área que a clínica atende, como bairros, cidade ou um raio em torno do consultório. O Google usa estimativas de localização, então pode haver pequenas variações." },
];

export const dentistAdsSearch = {
  title: "Tráfego Pago para Dentista: R$ 397 por campanha | IAdonto",
  description: "Google Ads para dentistas e clínicas odontológicas por R$ 397 por campanha. Anúncios na sua região, com verba a partir de R$ 20 por dia paga direto ao Google.",
  alt: "IAdonto. Tráfego pago para dentista por R$ 397 por campanha.",
};
