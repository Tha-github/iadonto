import assert from "node:assert/strict";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { themeBootstrap, themeStorageKey } from "../src/config/theme.ts";

function boot(getItem) {
  const dataset = { theme: "light" };
  runInNewContext(themeBootstrap, { document: { documentElement: { dataset } }, localStorage: { getItem } });
  return dataset.theme;
}

test("applies saved dark preference during document parsing", () => {
  assert.equal(boot((key) => {
    assert.equal(key, themeStorageKey);
    return "dark";
  }), "dark");
});

test("defaults to light when storage is empty, invalid or unavailable", () => {
  for (const stored of [null, "light", "invalid"]) {
    assert.equal(boot(() => stored), "light");
  }
  assert.equal(boot(() => { throw new Error("Storage disabled"); }), "light");
});
