import { pricing } from "../config/pricing.mjs";

export const monthlyBaseCost = pricing.monthlyFee;
export const advertisingDays = 30;

export const simulationFields = {
  contacts: { label: "Novos contatos por mês", initial: 120, max: 10000, decimals: 0, unit: "" },
  bookingRate: { label: "Taxa de agendamento", initial: 30, max: 100, decimals: 2, unit: "%" },
  attendanceRate: { label: "Taxa de comparecimento", initial: 60, max: 100, decimals: 2, unit: "%" },
  closingRate: { label: "Taxa de fechamento", initial: 25, max: 100, decimals: 2, unit: "%" },
  treatmentValue: { label: "Ticket médio por tratamento", initial: 800, max: 100000, decimals: 2, unit: "R$" },
  dailyAds: { label: "Investimento diário em anúncios", initial: pricing.dailyAdsMinimum, max: 10000, decimals: 2, unit: "R$" },
  whatsappFees: { label: "Tarifas mensais do WhatsApp (estimativa)", initial: 100, max: 100000, decimals: 2, unit: "R$" },
} as const;

export type SimulationField = keyof typeof simulationFields;
export type SimulationInputs = Record<SimulationField, number>;
export const simulationFieldKeys = Object.keys(simulationFields) as SimulationField[];

function validValue(field: SimulationField, value: number) {
  const { max, decimals } = simulationFields[field];
  const scaled = value * 10 ** decimals;
  return Number.isFinite(value) && value >= 0 && value <= max
    && Math.abs(scaled - Math.round(scaled)) < 1e-7;
}

export function parseSimulationValue(field: SimulationField, text: string): number | null {
  const value = text.trim();
  // Inputs accept a decimal comma and omit grouping separators while editing.
  const format = simulationFields[field].decimals ? /^\d+(?:,\d{1,2})?$/ : /^\d+$/;
  if (!format.test(value)) return null;
  const parsed = Number(value.replace(",", "."));
  return validValue(field, parsed) ? parsed : null;
}

export function calculateClinicSimulation(input: SimulationInputs) {
  for (const field of simulationFieldKeys) {
    if (!validValue(field, input[field])) throw new RangeError(`Valor fora do limite: ${field}`);
  }

  const evaluations = input.contacts * (input.bookingRate / 100);
  const attendances = evaluations * (input.attendanceRate / 100);
  const treatments = attendances * (input.closingRate / 100);
  const revenue = treatments * input.treatmentValue;
  const ads = input.dailyAds * advertisingDays;
  const investment = monthlyBaseCost + ads + input.whatsappFees;

  return {
    evaluations,
    attendances,
    treatments,
    revenue,
    investment,
    balance: revenue - investment,
    multiplier: revenue / investment,
  };
}
