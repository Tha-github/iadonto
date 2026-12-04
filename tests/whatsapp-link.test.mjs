import assert from "node:assert/strict";
import { test } from "node:test";
import { whatsappLink } from "../src/utils/whatsapp-link.ts";

test("omits WhatsApp destinations when unconfigured", () => {
  assert.equal(whatsappLink(undefined, "WHATSAPP_COMMERCIAL_NUMBER"), null);
  assert.equal(whatsappLink(" ", "WHATSAPP_DEMO_NUMBER"), null);
});

test("uses a fixed WhatsApp host and rejects invalid configuration", () => {
  const reservedTestNumber = "12025550100";
  for (const variable of ["WHATSAPP_COMMERCIAL_NUMBER", "WHATSAPP_DEMO_NUMBER"]) {
    assert.equal(whatsappLink(reservedTestNumber, variable), `https://wa.me/${reservedTestNumber}`);
    for (const invalid of ["https://example.test", "+12025550100", "00123", "123", "12025 550100", "1202555010045678"]) {
      assert.throws(() => whatsappLink(invalid, variable), new RegExp(variable));
    }
  }
});
