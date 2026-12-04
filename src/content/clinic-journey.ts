import type { IconName } from "@/components/icon";

type Item = { icon: IconName; title: string; text: string };

export const clinicJourney: {
  challenges: { title: string; introduction: string; conclusion: string; items: Item[] };
  process: { title: string; introduction: string; steps: Item[] };
  features: { title: string; introduction: string; items: Item[] };
} = {
  challenges: {
    title: "Quantos pacientes sua clínica deixa de atender enquanto está atendendo outros?",
    introduction: "Enquanto a recepção acolhe quem já está na clínica, novas conversas chegam pelo WhatsApp. Cada uma precisa de atenção, mesmo quando a equipe está ocupada.",
    conclusion: "A IAdonto apoia a recepção nas conversas administrativas de rotina para que a equipe possa se dedicar a quem está na clínica e aos casos que precisam de atenção humana.",
    items: [
      { icon: "moon", title: "Interesse fora do expediente", text: "Quem encontra a clínica à noite ou no fim de semana pode querer tirar uma dúvida ou marcar uma avaliação naquele momento." },
      { icon: "chat", title: "Mensagens aguardando resposta", text: "Quando várias conversas chegam juntas, algumas ficam para depois. Nesse intervalo, o interessado pode seguir buscando atendimento." },
      { icon: "calendarOff", title: "Interesse que não vira agendamento", text: "Uma pessoa pode perguntar sobre horários e interromper a conversa antes de escolher uma data. Sem uma retomada, o contato pode ficar em aberto." },
      { icon: "reception", title: "Recepção dedicada ao presencial", text: "Acolher pacientes, organizar a agenda e atender quem está no balcão exige atenção. Responder ao WhatsApp compete pelo mesmo tempo da equipe." },
      { icon: "megaphone", title: "Anúncios sem acompanhamento dos contatos", text: "O anúncio gera a primeira conversa. O investimento pode perder força quando ninguém consegue acompanhar o contato até a avaliação." },
      { icon: "conversationOff", title: "Conversas sem continuidade", text: "Potenciais pacientes que deixam de responder e não recebem um novo contato para concluir o agendamento." },
    ],
  },
  process: {
    title: "Da primeira mensagem à avaliação agendada.",
    introduction: "A IAdonto atrai potenciais pacientes da região e acompanha a conversa pelo WhatsApp exclusivo da clínica. A IA cuida das etapas administrativas e encaminha à equipe o que exige atendimento humano.",
    steps: [
      { icon: "location", title: "Atração de pacientes", text: "Os anúncios apresentam a clínica a pessoas da região e direcionam o primeiro contato para o WhatsApp." },
      { icon: "chat", title: "Atendimento pela IA", text: "A IA responde assim que a mensagem chega, inclusive fora do expediente, e esclarece dúvidas administrativas como horários, localização e disponibilidade." },
      { icon: "calendarCheck", title: "Agendamento da avaliação", text: "Quando o interessado decide marcar, a IA oferece horários disponíveis e registra a avaliação no Google Agenda." },
      { icon: "bell", title: "Confirmação e lembrete", text: "A IA confirma o horário na conversa e, antes da avaliação, envia um lembrete pelo WhatsApp." },
    ],
  },
  features: {
    title: "Sua clínica disponível mesmo quando você não está.",
    introduction: "O atendimento automatizado para dentistas cobre as tarefas administrativas de rotina. A equipe da clínica assume as conversas que exigem atendimento humano.",
    items: [
      { icon: "clock", title: "Atendimento 24 horas", text: "O WhatsApp exclusivo da IA responde a mensagens administrativas também à noite, nos fins de semana e fora do expediente." },
      { icon: "mic", title: "Compreensão de áudios", text: "A IA entende mensagens de voz e dá continuidade à conversa quando o assunto é administrativo." },
      { icon: "calendarCheck", title: "Agendamento pelo Google Agenda", text: "A IA consulta horários disponíveis e registra a avaliação escolhida pelo interessado no Google Agenda." },
      { icon: "followUp", title: "Acompanhamento de interessados", text: "A IA retoma conversas que ficaram em aberto antes do agendamento." },
      { icon: "bell", title: "Lembretes de avaliações", text: "A pessoa recebe pelo WhatsApp um lembrete da avaliação que marcou." },
      { icon: "calendarSwap", title: "Remarcação e cancelamento", text: "Pelo WhatsApp, a pessoa pode remarcar ou cancelar avaliações que foram agendadas pela IA." },
      { icon: "person", title: "Encaminhamento para atendimento humano", text: "Quando o assunto foge da rotina administrativa, a IA encaminha a conversa à equipe da clínica." },
    ],
  },
};
