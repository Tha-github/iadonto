import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const path = "/site-para-dentista";
const widths = [1920, 1440, 1366, 1280, 1024, 820, 768, 430, 390, 375, 320];
test.use({ hasTouch: true });

for (const theme of ["light", "dark"]) {
  test(`larguras, tema ${theme} e acessibilidade do site para dentista`, async ({ page }) => {
    await page.addInitScript((value) => localStorage.setItem("iadonto-theme", value), theme);
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (entry) => { if (entry.type() === "error") errors.push(entry.text()); });
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 950 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${width}px`).toBe(width);
      const navFits = await page.locator(".navbar").evaluate((el) => {
        const outer = el.getBoundingClientRect();
        return [...el.children].filter((child) => child.getClientRects().length).every((child) => child.getBoundingClientRect().right <= outer.right + 1);
      });
      expect(navFits, `navbar ${width}px`).toBe(true);
    }
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 950 });
      await page.locator("details.faq__item").first().evaluate((element) => { (element as HTMLDetailsElement).open = true; });
      const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(result.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(({ target }) => target) }))).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}

test("orçamento completo por teclado e toque, correção, reinício e privacidade", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(path);
  const quote = page.locator("#orcamento");
  const requests: string[] = [];
  page.on("request", (request) => { if (!request.url().startsWith(new URL(page.url()).origin)) requests.push(request.url()); });
  await expect(quote.getByRole("log")).toContainText("Olá! Vou fazer 4 perguntas rápidas");
  const input = quote.getByRole("textbox");
  await input.fill("  ");
  await input.press("Enter");
  await expect(quote.getByRole("alert")).toBeVisible();
  await input.fill("Clínica São João");
  await input.press("Enter");
  await expect(input).toBeFocused();
  await input.fill("Implantes e limpeza");
  await quote.getByRole("button", { name: "Enviar", exact: true }).click();
  await quote.getByRole("button", { name: "Ainda não sei" }).tap();
  await quote.getByRole("button", { name: "Não", exact: true }).click();
  await expect(quote.getByRole("heading", { name: "Resumo do orçamento" })).toBeFocused();
  await expect(quote.getByRole("progressbar")).toHaveAttribute("value", "4");
  await quote.getByRole("button", { name: "Corrigir: Nome da clínica" }).click();
  await expect(input).toHaveValue("Clínica São João");
  await input.fill("Clínica Sorriso");
  await input.press("Enter");
  await expect(quote.locator("dl")).toContainText("Clínica Sorriso");
  const send = quote.getByRole("link", { name: "Enviar orçamento pelo WhatsApp" });
  if (process.env.WHATSAPP_COMMERCIAL_NUMBER) {
    const href = new URL((await send.getAttribute("href"))!);
    expect(href.origin).toBe("https://wa.me");
    expect(href.searchParams.get("text")).toContain("Nome da clínica: Clínica Sorriso");
  } else {
    await expect(send).toHaveCount(0);
    await expect(quote.getByText(/WhatsApp comercial ainda não está disponível/)).toBeVisible();
  }
  expect(requests).toEqual([]);
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([]);
  await quote.getByRole("button", { name: "Reiniciar orçamento" }).click();
  await expect(input).toHaveValue("");
  await expect(quote.getByRole("progressbar")).toHaveAttribute("value", "0");
});

test("cada plano preenche a quantidade e os links comerciais levam aos destinos certos", async ({ page }) => {
  await page.goto(path);
  const quote = page.locator("#orcamento");
  for (const plan of ["1 tratamento", "Até 3 tratamentos", "Até 10 tratamentos"]) {
    await page.getByRole("link", { name: `Escolher ${plan}`, exact: true }).click();
    await expect(page).toHaveURL(/#orcamento$/);
    await quote.getByRole("textbox").fill("Minha clínica");
    await quote.getByRole("textbox").press("Enter");
    await quote.getByRole("textbox").fill("Limpeza");
    await quote.getByRole("textbox").press("Enter");
    await expect(quote.getByRole("group", { name: /domínio próprio/ })).toBeVisible();
    await quote.getByRole("button", { name: "Sim" }).click();
    await expect(quote.locator(".dentist-quote__plan")).toHaveText(`Plano de interesse: ${plan}`);
    if (process.env.WHATSAPP_COMMERCIAL_NUMBER) {
      const link = quote.getByRole("link", { name: "Enviar orçamento pelo WhatsApp" });
      const target = new URL((await link.getAttribute("href"))!);
      expect(target.searchParams.get("text")).toContain(`Plano de interesse: ${plan}`);
      if (plan === "Até 10 tratamentos") {
        await page.route("https://wa.me/**", (route) => route.fulfill({ body: "Destino interceptado pelo teste" }));
        await link.click();
        await expect(page).toHaveURL(/^https:\/\/wa\.me\//);
        await page.goBack();
        break;
      }
    }
    await quote.getByRole("button", { name: "Reiniciar orçamento" }).click();
  }
  await page.getByRole("link", { name: "Ver exemplo" }).click();
  await expect(page).toHaveURL(/#exemplo-site$/);
  await page.getByRole("link", { name: "Quero o meu" }).click();
  await expect(page).toHaveURL(/#orcamento$/);
  await page.locator(".conversion").getByRole("link", { name: "Pedir orçamento" }).click();
  await expect(page).toHaveURL(/#orcamento$/);
});

test("navegação entre páginas mantém tema, metadados e dados estruturados", async ({ page, request, browser }) => {
  await page.goto("/");
  const theme = page.getByRole("button", { name: /Tema escuro/ });
  await theme.click();
  await page.getByRole("navigation", { name: "Navegação principal" }).getByRole("link", { name: "Site para Dentista", exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${path}$`));
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page).toHaveTitle("Site para Dentista a partir de R$ 500 | IAdonto");
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", `https://iadonto.com.br${path}`);
  const socialImage = await page.locator('meta[property="og:image"]').getAttribute("content");
  const image = new URL(socialImage!);
  expect(image.pathname).toBe(`${path}/opengraph-image`);
  expect((await request.get(image.pathname + image.search)).headers()["content-type"]).toMatch(/image\/png/);
  const entities = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(entities["@graph"].filter((entity: { "@type": string }) => entity["@type"] === "Offer").map((entity: { price: number }) => entity.price)).toEqual([500, 700, 800]);
  const response = await request.get(path);
  expect(response.headers()["content-security-policy"]).toContain("form-action 'none'");
  const staticContext = await browser.newContext({ javaScriptEnabled: false });
  try {
    const staticPage = await staticContext.newPage();
    await staticPage.goto(new URL(path, page.url()).href);
    const faq = staticPage.locator(".faq__item");
    await expect(faq).toHaveCount(7);
    await faq.first().locator("summary").press("Enter");
    await expect(faq.first().locator("p")).toBeVisible();
  } finally {
    await staticContext.close();
  }
  await page.locator(".site-header .wordmark").click();
  await expect(page).toHaveURL(/\/#inicio$/);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
