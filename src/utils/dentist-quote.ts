export const quoteQuestions = [
  "Qual é o nome da sua clínica?",
  "Quais tratamentos odontológicos você oferece?",
  "Quantos tratamentos você gostaria de destacar no seu site?",
  "Sua clínica já possui um domínio próprio?",
] as const;

export const quoteLabels = ["Nome da clínica", "Tratamentos oferecidos", "Quantidade de tratamentos que desejo destacar", "Possui domínio próprio"] as const;
export const quantityOptions = ["1 tratamento", "Até 3 tratamentos", "Até 10 tratamentos", "Ainda não sei"] as const;
export const domainOptions = ["Sim", "Não", "Não sei"] as const;
export type QuoteStep = 0 | 1 | 2 | 3;
export type QuoteAnswers = [string, string, string, string];

export function normalizeQuoteAnswer(value: string, limit: number) {
  return value.replace(/[\p{Cc}\p{Cf}\s]+/gu, " ").trim().slice(0, limit).trim();
}

export function quoteWhatsappHref(whatsapp: string | null, answers: QuoteAnswers, plan?: string) {
  if (!whatsapp || !/^https:\/\/wa\.me\/[1-9]\d{7,14}$/.test(whatsapp)) return null;
  const url = new URL(whatsapp);
  const lines = quoteLabels.map((label, index) => `${label}: ${answers[index]}`);
  if (plan) lines.push(`Plano de interesse: ${plan}`);
  url.searchParams.set("text", ["Olá! Gostaria de solicitar um orçamento para criação de um site odontológico.", ...lines].join("\n\n"));
  return url.href;
}
