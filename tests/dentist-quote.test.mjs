import assert from "node:assert/strict";
import { test } from "node:test";
import { URL } from "node:url";
import { dentistSitePlans } from "../src/content/dentist-site.ts";
import { normalizeQuoteAnswer, quantityOptions, quoteWhatsappHref } from "../src/utils/dentist-quote.ts";

const answers = ["Clínica São João & Filhos", "Limpeza + implante", "Até 3 tratamentos", "Sim"];

test("normalizes whitespace and control characters, rejects blanks and limits length", () => {
  assert.equal(normalizeQuoteAnswer("  \n\u0000\u200b  ", 100), "");
  assert.equal(normalizeQuoteAnswer("  Clínica\n São João  ", 100), "Clínica São João");
  assert.equal(normalizeQuoteAnswer("x".repeat(400), 250).length, 250);
});

test("encodes answers in one WhatsApp text parameter at the configured origin", () => {
  const url = new URL(quoteWhatsappHref("https://wa.me/12025550100", answers, "Até 3 tratamentos"));
  assert.equal(url.origin, "https://wa.me");
  assert.deepEqual([...url.searchParams.keys()], ["text"]);
  const message = url.searchParams.get("text");
  assert.match(message, /Nome da clínica: Clínica São João & Filhos/);
  assert.match(message, /Tratamentos oferecidos: Limpeza \+ implante/);
  assert.match(message, /Plano de interesse: Até 3 tratamentos/);
  assert.doesNotMatch(new URL(quoteWhatsappHref("https://wa.me/12025550100", answers)).searchParams.get("text"), /Plano de interesse/);
  assert.equal(quoteWhatsappHref(null, answers), null);
  assert.equal(quoteWhatsappHref("https://example.test/", answers), null);
});

test("matches each plan to the corresponding answer and Pix installment", () => {
  assert.deepEqual(dentistSitePlans.map(({ label }) => label), quantityOptions.slice(0, 3));
  assert.deepEqual(dentistSitePlans.map(({ price, installment }) => [price, installment]), [[500, 250], [700, 350], [800, 400]]);
});
