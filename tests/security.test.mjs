import assert from "node:assert/strict";
import { test } from "node:test";
import { contentSecurityPolicy } from "../src/config/security.ts";
import { approvedHttpsLink } from "../src/utils/approved-link.ts";

test("scopes the production CSP to its nonce and local resources", () => {
  const policy = contentSecurityPolicy("per-response");
  assert.match(policy, /script-src 'self' 'nonce-per-response' 'strict-dynamic'/);
  assert.match(policy, /style-src-attr 'none'/);
  assert.match(policy, /frame-ancestors 'none'/);
  assert.match(policy, /form-action 'none'/);
  assert.doesNotMatch(policy, /unsafe-inline|unsafe-eval|wss?:/);
  assert.match(contentSecurityPolicy("per-response", true), /'unsafe-eval'/);
});

test("accepts only absolute HTTPS links without credentials", () => {
  assert.equal(approvedHttpsLink("https://example.test/privacy"), "https://example.test/privacy");
  for (const url of ["http://example.test", "//example.test", "/privacy", "https://user@example.test", "mailto:contact@example.test"]) {
    assert.throws(() => approvedHttpsLink(url), /HTTPS/);
  }
});
