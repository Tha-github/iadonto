import { pricing } from "@/config/pricing.mjs";

const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: pricing.currency });
export const monthlyPrice = money.format(pricing.monthlyFee);
export const dailyAdsPrice = money.format(pricing.dailyAdsMinimum);

export const planDeliverables = [
  "Site profissional da clínica, responsivo e preparado para receber novos contatos",
  "Google Meu Negócio: criação ou otimização do Perfil da Empresa no Google para facilitar a descoberta local",
  "Inteligência artificial no WhatsApp para atendimento administrativo 24 horas, com compreensão de áudios",
  "Agendamento pelo Google Agenda, acompanhamento de interessados e lembretes de avaliações",
  "Remarcação e cancelamento de avaliações pela IA, com encaminhamento à equipe quando necessário",
  "Google Ads para aquisição de novos pacientes na região da clínica",
  "Relatório mensal de resultados enviado pelo WhatsApp",
];

type Question = { question: string; answer: string; link?: { href: string; label: string } };

export const questions: readonly Question[] = [
  { question: "O que é a IAdonto?", answer: "A IAdonto é uma solução de captação e atendimento com IA para dentistas e clínicas odontológicas. Ela combina presença digital, anúncios na região e atendimento administrativo pelo WhatsApp." },
  { question: "Como a IAdonto atrai novos pacientes?", answer: "A IAdonto faz a captação de pacientes odontológicos com anúncios na região da clínica. Os anúncios e os canais digitais levam os interessados ao WhatsApp exclusivo para o atendimento por IA." },
  { question: "Quanto custa a IAdonto?", answer: `A mensalidade é de ${monthlyPrice}. O investimento em anúncios começa em ${dailyAdsPrice} por dia, e as tarifas do WhatsApp são cobradas diretamente pela Meta, com valores que variam conforme o uso. Não há taxa de implantação nem fidelidade com multa.` },
  { question: "Preciso trocar o WhatsApp da clínica?", answer: "A IA atende em um número de WhatsApp exclusivo, dedicado à clínica e separado do número usado pela recepção. A possibilidade de usar o número atual da clínica deve ser confirmada com a IAdonto antes da contratação." },
  { question: "A inteligência artificial atende 24 horas?", answer: "Sim, a IA responde a mensagens administrativas pelo WhatsApp 24 horas por dia, inclusive fora do expediente." },
  { question: "A inteligência artificial entende mensagens de áudio?", answer: "Sim, a IA compreende mensagens de voz no WhatsApp. Ela dá continuidade à conversa quando o assunto é administrativo." },
  { question: "Como os agendamentos são realizados?", answer: "O agendamento odontológico pelo WhatsApp usa os horários disponíveis no Google Agenda. A IA oferece opções e registra a avaliação no horário escolhido pelo paciente." },
  { question: "Funciona com meu sistema odontológico?", answer: "A integração confirmada para agendamentos é com o Google Agenda. Consulte a IAdonto sobre a compatibilidade com seu sistema odontológico antes de contratar." },
  { question: "A inteligência artificial substitui minha secretária?", answer: "A equipe da clínica continua responsável pelo atendimento humano. A IA para consultório odontológico apoia a recepção nas conversas administrativas de rotina." },
  { question: "A inteligência artificial responde dúvidas clínicas?", answer: "A IA responde apenas a questões administrativas. Quando a conversa exige atendimento humano, ela é encaminhada à equipe." },
  { question: "Preciso investir em anúncios?", answer: `Sim, o investimento em anúncios começa em ${dailyAdsPrice} por dia, além da mensalidade da IAdonto.` },
  { question: "Existe taxa de implantação?", answer: "Não há taxa de implantação." },
  { question: "Como acompanho os resultados?", answer: "A clínica recebe um relatório mensal pelo WhatsApp com investimento, contatos e avaliações agendadas, entre outros indicadores. Os tratamentos fechados são informados pela clínica, e a receita aparece identificada como informada ou estimada." },
  { question: "Posso experimentar antes de contratar?", answer: "Sim, a demonstração pelo WhatsApp é feita como paciente da Clínica Sorriso, quando o canal está disponível. A página também mostra um exemplo de conversa.", link: { href: "#demonstracao", label: "Ver demonstração" } },
  { question: "Existe garantia de quantidade de pacientes?", answer: "As projeções do site são hipotéticas e não garantem uma quantidade de pacientes. O resultado depende de fatores como procura na região, agendamentos, comparecimento e conversão." },
];
