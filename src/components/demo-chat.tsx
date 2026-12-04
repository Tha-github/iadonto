"use client";

import { useEffect, useRef, useState } from "react";
import { demoConversation } from "@/content/commercial-details";

export function DemoChat() {
  const [step, setStep] = useState<number | null>(null);
  const [draft, setDraft] = useState("");
  const messages = useRef<HTMLOListElement>(null);
  const nextMessage = step === null ? undefined : demoConversation[step];
  const patientTyping = nextMessage?.speaker === "Paciente";

  useEffect(() => {
    const list = messages.current;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setStep((current) => current ?? 0);
    }, { threshold: 0.5 });

    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (step === null || !nextMessage) return;

    const startedAt = performance.now();
    const duration = patientTyping ? Math.max(650, nextMessage.text.length * 24) : 1300;
    const typing = patientTyping ? window.setInterval(() => {
      setDraft(nextMessage.text.slice(0, Math.floor((performance.now() - startedAt) / 24)));
    }, 48) : undefined;
    const send = window.setTimeout(() => {
      setDraft("");
      setStep(step + 1);
    }, duration + (patientTyping ? 200 : 0));

    return () => {
      window.clearInterval(typing);
      window.clearTimeout(send);
    };
  }, [nextMessage, patientTyping, step]);

  useEffect(() => {
    const list = messages.current;
    if (list && step !== null) list.scrollTop = step === 0 ? 0 : list.scrollHeight;
  }, [step]);

  function handlePlayback() {
    setDraft("");
    const skipAnimation = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStep(nextMessage || skipAnimation ? demoConversation.length : 0);
  }

  return (
    <>
      <ol className="phone__messages" ref={messages} role="list" tabIndex={0} aria-label="Conversa simulada">
        {demoConversation.slice(0, step ?? demoConversation.length).map(({ speaker, text }) => (
          <li className={speaker === "Paciente" ? "phone__bubble phone__bubble--out" : "phone__bubble phone__bubble--in"} key={text}>
            <span className="visually-hidden">{speaker}: </span>
            {text}
          </li>
        ))}
        {nextMessage && !patientTyping && (
          <li className="phone__bubble phone__bubble--in phone__typing" aria-hidden="true">
            Digitando<span>…</span>
          </li>
        )}
      </ol>
      <div className="phone__composer">
        <span aria-hidden="true">{draft || "Mensagem"}</span>
        <button type="button" onClick={handlePlayback}>
          {nextMessage ? "Ver conversa completa" : "Rever conversa"}
        </button>
      </div>
    </>
  );
}
