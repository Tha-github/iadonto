import type { FaqQuestion } from "@/components/faq-list";
import { dentistSitePage } from "@/config/service-pages";

export const dentistAiQuestions: readonly FaqQuestion[] = [
  { question: "O que é a IA no WhatsApp para dentista?", answer: "É uma inteligência artificial que responde às mensagens da clínica no WhatsApp. Ela tira dúvidas administrativas, como horários e localização, e agenda avaliações no Google Agenda." },
  { question: "A IA atende 24 horas?", answer: "Sim. Ela responde a mensagens administrativas a qualquer hora, inclusive à noite, nos fins de semana e fora do expediente." },
  { question: "Preciso trocar o WhatsApp da clínica?", answer: "A IA atende em um número de WhatsApp exclusivo, separado do número da recepção. A possibilidade de usar o número atual da clínica deve ser confirmada com a IAdonto antes da contratação." },
  { question: "A IA entende áudios?", answer: "Sim. Ela entende mensagens de voz e continua a conversa quando o assunto é administrativo." },
  { question: "A IA responde dúvidas clínicas?", answer: "Não. Ela responde apenas a questões administrativas. Quando a conversa precisa de um profissional, ela encaminha para a equipe da clínica." },
  { question: "A IA substitui minha secretária?", answer: "Não. A equipe continua responsável pelo atendimento humano. A IA ajuda nas conversas de rotina para a recepção ter mais tempo para quem está na clínica." },
  { question: "Funciona com meu sistema odontológico?", answer: "A integração confirmada para agendamentos é com o Google Agenda. Consulte a IAdonto sobre o seu sistema antes de contratar." },
  { question: "Preciso ter um site?", answer: "Não é obrigatório para a IA funcionar. Se quiser um site com botão de WhatsApp em destaque, a IAdonto também cria.", link: { href: dentistSitePage.path, label: "Ver site para dentista" } },
];

export const dentistAiSearch = {
  title: "IA no WhatsApp para Dentista: atendimento 24 horas | IAdonto",
  description: "Inteligência artificial no WhatsApp para dentistas e clínicas odontológicas. Responde 24 horas, entende áudios, agenda avaliações no Google Agenda e envia lembretes.",
  alt: "IAdonto. IA no WhatsApp para dentista, com atendimento 24 horas.",
};
