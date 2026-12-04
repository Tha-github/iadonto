import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const theme of ["light", "dark"] as const) {
  for (const width of [390, 1440]) {
    test(`sem violações WCAG A/AA detectáveis no tema ${theme} em ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.addInitScript((value) => localStorage.setItem("iadonto-theme", value), theme);
      await page.goto("/");
      // Abre conteúdos recolhidos para que o contraste e a estrutura também sejam avaliados.
      await page.locator("details:not(.mobile-menu)").evaluateAll((items) => items.forEach((item) => item.removeAttribute("name")));
      await page.locator("details:not(.mobile-menu)").evaluateAll((items) => items.forEach((item) => ((item as HTMLDetailsElement).open = true)));
      if (width < 1024) await page.getByLabel("Menu de navegação").click();
      const results = await new AxeBuilder({ page }).withTags(tags).analyze();
      const summary = results.violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target.join(" ")).join(", ")}`);
      expect(summary).toEqual([]);
    });
  }
}

test("a 404 não tem violações WCAG A/AA detectáveis", async ({ page }) => {
  await page.goto("/pagina-inexistente");
  const results = await new AxeBuilder({ page }).withTags(tags).analyze();
  expect(results.violations.map(({ id }) => id)).toEqual([]);
});
