import assert from "node:assert/strict";
import { test } from "node:test";
import vm from "node:vm";
import { contentSecurityPolicy } from "../src/config/security.ts";
import { googleAdsBootstrap, googleAdsConfig } from "../src/utils/google-ads.ts";

const whatsapp = "https://wa.me/12025550100";

test("loads no Google Ads tag when unconfigured and rejects invalid values", () => {
  assert.equal(googleAdsConfig(undefined, undefined), null);
  assert.equal(googleAdsConfig(" ", ""), null);
  for (const [id, label] of [["G-ABC123", ""], ["AW-123456789/abc", ""], ["AW-123456789", 'a"b;alert(1)'], ["", "AbCdEfGh"]]) {
    assert.throws(() => googleAdsConfig(id, label), /GOOGLE_ADS/);
  }
});

test("reports one conversion per commercial WhatsApp click only", () => {
  let click;
  class Element { constructor(href) { this.href = href; } closest() { return this.href ? this : null; } }
  const window = {};
  const context = { window, Element, get dataLayer() { return window.dataLayer; }, document: { addEventListener: (_, listener) => { click = listener; } } };
  vm.runInNewContext(googleAdsBootstrap(googleAdsConfig("AW-123456789", "AbC-dEf_123"), whatsapp), context);
  for (const href of [`${whatsapp}?text=oi`, "https://wa.me/12025550199?text=oi", "https://iadonto.com.br/#investimento", null]) {
    click({ target: new Element(href) });
  }
  const conversions = window.dataLayer.map((entry) => [...entry]).filter(([, name]) => name === "conversion");
  assert.equal(conversions.length, 1);
  assert.equal(conversions[0][2].send_to, "AW-123456789/AbC-dEf_123");
});

test("opens the CSP to Google hosts only when ads are enabled", () => {
  assert.doesNotMatch(contentSecurityPolicy("n"), /google|doubleclick/);
  assert.match(contentSecurityPolicy("n", false, true), /connect-src 'self' [^;]*googleadservices/);
});
