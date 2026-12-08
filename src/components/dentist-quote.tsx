"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { dentistSitePlans } from "@/content/dentist-site";
import { domainOptions, normalizeQuoteAnswer, quantityOptions, quoteLabels, quoteQuestions, quoteWhatsappHref, type QuoteAnswers, type QuoteStep } from "@/utils/dentist-quote";
import { Button, ButtonLink } from "./ui";

const empty: QuoteAnswers = ["", "", "", ""];
const steps = [0, 1, 2, 3] as const;

export function DentistQuote({ whatsapp }: { whatsapp: string | null }) {
  const [answers, setAnswers] = useState<QuoteAnswers>(empty);
  const [editing, setEditing] = useState<QuoteStep | null>(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const focusNext = useRef(false);
  const controls = useRef<HTMLDivElement>(null);
  const step = editing ?? steps.find((index) => !answers[index]);
  const completed = answers.filter(Boolean).length;
  const plan = dentistSitePlans.find(({ label }) => label === answers[2]);
  const destination = step === undefined ? quoteWhatsappHref(whatsapp, answers, plan?.label) : null;
  const limit = step === 0 ? 100 : 250;

  useEffect(() => {
    function selectPlan(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLElement>("[data-quote-plan]");
      const selected = dentistSitePlans.find(({ id }) => id === link?.dataset.quotePlan);
      if (!selected || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      setAnswers(([clinic, treatments, , domain]) => [clinic, treatments, selected.label, domain]);
      setEditing(null);
      setDraft("");
      setError("");
    }
    document.addEventListener("click", selectPlan);
    return () => document.removeEventListener("click", selectPlan);
  }, []);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
    if (focusNext.current) {
      focusNext.current = false;
      controls.current?.querySelector<HTMLElement>("[data-quote-focus]")?.focus({ preventScroll: true });
    }
  }, [step, answers]);

  function answer(value: string) {
    if (step === undefined) return;
    const clean = normalizeQuoteAnswer(value, limit);
    if (!clean) {
      setError("Digite uma resposta para continuar.");
      return;
    }
    focusNext.current = true;
    setAnswers((current) => {
      const next: QuoteAnswers = [...current];
      next[step] = clean;
      return next;
    });
    setEditing(null);
    setDraft("");
    setError("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    answer(draft);
  }

  function reset() {
    focusNext.current = true;
    setAnswers([...empty]);
    setEditing(null);
    setDraft("");
    setError("");
  }

  return (
    <div className="dentist-quote" id="orcamento" tabIndex={-1} aria-labelledby="dentist-quote-title">
      <div className="dentist-quote__device">
        <div className="dentist-quote__camera" aria-hidden="true" />
        <header className="dentist-quote__header">
          <p>Assistente de orçamento da IAdonto</p>
          <h2 id="dentist-quote-title">Orçamento em 1 minuto</h2>
          <p>Responda 4 perguntas e envie pelo WhatsApp.</p>
          <div className="dentist-quote__progress">
            <progress max={4} value={completed} aria-label="Respostas preenchidas" />
            <span>{completed} de 4</span>
          </div>
        </header>
        <div className="dentist-quote__log" ref={log} role="log" aria-label="Conversa de orçamento" tabIndex={0}>
        <ol role="list">
          <li className="phone__bubble phone__bubble--in">Olá! Vou fazer 4 perguntas rápidas para montar seu orçamento. {quoteQuestions[0]}</li>
          {steps.map((index) => answers[index] && (
            <li className="dentist-quote__exchange" key={index}>
              {index > 0 && <p className="phone__bubble phone__bubble--in">{quoteQuestions[index]}</p>}
              <p className="phone__bubble phone__bubble--out"><span className="visually-hidden">Sua resposta: </span>{answers[index]}</p>
            </li>
          ))}
          {step !== undefined && (step > 0 || editing !== null) && <li className="phone__bubble phone__bubble--in">{quoteQuestions[step]}</li>}
        </ol>
        </div>
        <div className="dentist-quote__controls" ref={controls}>
          {step === undefined ? (
            <>
              <h3 tabIndex={-1} data-quote-focus>Resumo do orçamento</h3>
              <dl className="dentist-quote__summary">
                {steps.map((index) => <div key={index}>
                  <dt>{quoteLabels[index]}</dt>
                  <dd>{answers[index]}</dd>
                  <dd><Button variant="secondary" aria-label={`Corrigir: ${quoteLabels[index]}`} onClick={() => {
                    focusNext.current = true;
                    setEditing(index);
                    setDraft(answers[index]);
                  }}>Corrigir</Button></dd>
                </div>)}
              </dl>
              {plan && <p className="dentist-quote__plan">Plano de interesse: <strong>{plan.label}</strong></p>}
              {destination
                ? <ButtonLink href={destination}>Enviar orçamento pelo WhatsApp</ButtonLink>
                : <p className="text-body">O WhatsApp comercial ainda não está disponível para envio.</p>}
            </>
          ) : step < 2 ? (
            <form className="dentist-quote__form" onSubmit={submit} noValidate>
              <label className="visually-hidden" htmlFor="dentist-quote-input">{quoteQuestions[step]}</label>
              <input id="dentist-quote-input" data-quote-focus autoComplete="off" maxLength={limit} value={draft} placeholder="Digite sua resposta" aria-required="true" aria-invalid={Boolean(error)} aria-describedby={error ? "dentist-quote-error" : undefined} onChange={(event) => { setDraft(event.target.value); setError(""); }} />
              <Button type="submit">Enviar</Button>
              {error && <p id="dentist-quote-error" role="alert">{error}</p>}
            </form>
          ) : (
            <div className="dentist-quote__options" role="group" aria-label={quoteQuestions[step]}>
              {(step === 2 ? quantityOptions : domainOptions).map((option, index) => (
                <Button key={option} variant="secondary" data-quote-focus={index === 0 ? "" : undefined} onClick={() => answer(option)}>{option}</Button>
              ))}
            </div>
          )}
          {(completed > 0 || draft || error) && <Button className="dentist-quote__reset" variant="secondary" onClick={reset}>Reiniciar orçamento</Button>}
        </div>
      </div>
      <div className="dentist-quote__notebook-base" aria-hidden="true">
        <span className="dentist-quote__notebook-keys" />
        <span className="dentist-quote__notebook-trackpad" />
      </div>
      <p className="dentist-quote__privacy">Seus dados são utilizados para responder ao seu pedido de orçamento. Envie apenas informações comerciais da clínica, sem dados de pacientes.</p>
      <noscript><p className="dentist-quote__privacy">Ative o JavaScript para preencher o orçamento.</p></noscript>
    </div>
  );
}
