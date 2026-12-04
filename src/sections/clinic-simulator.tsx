"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/icon";
import { Button, Container } from "@/components/ui";
import { SectionHead } from "@/components/section-head";
import { SimulationComparison } from "@/components/simulation-comparison";
import {
  advertisingDays, calculateClinicSimulation, monthlyBaseCost, parseSimulationValue,
  simulationFields, simulationFieldKeys, type SimulationField, type SimulationInputs,
} from "@/utils/clinic-simulation";

const initialValues = Object.fromEntries(
  simulationFieldKeys.map((field) => [field, String(simulationFields[field].initial)]),
) as Record<SimulationField, string>;
const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const counts = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });

export function ClinicSimulator() {
  const [values, setValues] = useState(initialValues);
  const resultsDialog = useRef<HTMLDialogElement>(null);
  const parsed = simulationFieldKeys.map((field) => [field, parseSimulationValue(field, values[field])] as const);
  const result = parsed.every(([, value]) => value !== null)
    ? calculateClinicSimulation(Object.fromEntries(parsed) as SimulationInputs)
    : null;

  return (
    <section className="section section--panel section--tab clinic-simulator" id="simulador" aria-labelledby="simulador-title">
      <Container>
        <SectionHead id="simulador-title" eyebrow="Simulador" title="Descubra o potencial de faturamento da sua clínica." accent="da sua clínica.">
          <p className="text-lead">Ajuste os números da sua clínica e veja como cada etapa influencia o cenário mensal.</p>
          <noscript><p className="text-body">Ative o JavaScript para editar o cenário de exemplo e atualizar os resultados.</p></noscript>
        </SectionHead>
        <form className="clinic-simulator__layout" onSubmit={(event) => {
          event.preventDefault();
          if (!result) {
            event.currentTarget.querySelector<HTMLInputElement>('input[aria-invalid="true"]')?.focus();
            return;
          }
          resultsDialog.current?.showModal();
        }}>
          <fieldset className="clinic-simulator__fields" aria-describedby="simulador-format">
            <legend>Dados da simulação</legend>
            <p className="clinic-simulator__muted" id="simulador-format">Use vírgula para decimais e digite sem separador de milhar.</p>
            {parsed.map(([field, parsedValue]) => {
              const { label, unit, decimals, max } = simulationFields[field];
              const id = `simulador-${field}`;
              const invalid = parsedValue === null;

              return (
                <div className="clinic-simulator__field" key={field}>
                  <label htmlFor={id}>{label}</label>
                  <div className="clinic-simulator__input">
                    {unit === "R$" && <span aria-hidden="true">R$</span>}
                    <input id={id} inputMode={decimals ? "decimal" : "numeric"} maxLength={16} autoComplete="off"
                      value={values[field]} aria-invalid={invalid}
                      aria-describedby={invalid ? `${id}-error` : unit ? `${id}-unit` : undefined}
                      onChange={(event) => setValues({ ...values, [field]: event.currentTarget.value })} />
                    {unit === "%" && <span aria-hidden="true">%</span>}
                  </div>
                  {unit && <span className="clinic-simulator__sr" id={`${id}-unit`}>{unit === "%" ? "Em porcentagem" : "Em reais"}</span>}
                  {invalid && <p className="clinic-simulator__error" id={`${id}-error`}>Digite {decimals ? "um valor" : "um número inteiro"} de 0 a {counts.format(max)}{unit === "%" ? "%" : ""}.</p>}
                </div>
              );
            })}
            <div className="clinic-simulator__actions">
              <Button type="submit">Gerar simulação</Button>
              <Button variant="secondary" onClick={() => setValues(initialValues)}>Restaurar valores de exemplo</Button>
            </div>
          </fieldset>
        </form>
        <dialog ref={resultsDialog} className="clinic-simulator__dialog" aria-labelledby="simulador-resultados">
          <div className="clinic-simulator__results">
            <div className="clinic-simulator__results-header">
              <h3 id="simulador-resultados">Resultados estimados</h3>
              <Button variant="icon" aria-label="Fechar resultados" onClick={() => resultsDialog.current?.close()}><Icon name="close" /></Button>
            </div>
            {result ? (
              <>
                <dl className="clinic-simulator__funnel">
                  <div><dt>Avaliações esperadas</dt><dd>{counts.format(result.evaluations)}</dd></div>
                  <div><dt>Comparecimentos esperados</dt><dd>{counts.format(result.attendances)}</dd></div>
                  <div><dt>Tratamentos esperados</dt><dd>{counts.format(result.treatments)}</dd></div>
                </dl>
                <SimulationComparison result={result} money={money} />
                <dl className="clinic-simulator__multiplier"><div>
                  <dt>Receita potencial por real investido</dt><dd>{money.format(result.multiplier)}</dd>
                </div></dl>
              </>
            ) : <p className="text-body">Corrija os campos indicados para calcular os resultados.</p>}
            <p className="clinic-simulator__muted">O investimento inclui a mensalidade de {money.format(monthlyBaseCost)}, {advertisingDays} dias de anúncios e uma estimativa das tarifas do WhatsApp, que a Meta cobra à parte e variam conforme o uso.</p>
          </div>
        </dialog>
        <p className="clinic-simulator__note">
          Os resultados são hipotéticos e dependem das taxas de conversão e comparecimento, do ticket médio e de outros fatores.
          O saldo desconta apenas o investimento comercial. Custos clínicos, impostos e despesas operacionais ficam fora do cálculo.
          Os valores digitados são usados apenas no seu navegador.
        </p>
      </Container>
    </section>
  );
}
