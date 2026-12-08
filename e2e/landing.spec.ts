import { expect, test, type Page } from "@playwright/test";

const widths = [320, 375, 390, 430, 768, 820, 1024, 1280, 1366, 1440, 1920];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

test.describe("layout responsivo", () => {
  for (const width of widths) {
    test(`sem rolagem horizontal nem erros em ${width}px`, async ({ page }) => {
      const errors = collectErrors(page);
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const { scrollWidth, clientWidth, clipped } = await page.evaluate(() => {
        const root = document.documentElement;
        // Ignora o conteúdo do menu mobile fechado, que não é renderizado para o visitante.
        const clipped = [...document.querySelectorAll("main *, header *, footer *")]
          .filter((el) => el.checkVisibility() && !el.closest("details:not([open]) > :not(summary)"))
          .filter((el) => {
            // Recorta o elemento pelos contêineres com overflow clip/hidden: decoração recortada não conta.
            const box = el.getBoundingClientRect();
            const { width } = box;
            let { left, right } = box;
            for (let parent = el.parentElement; parent; parent = parent.parentElement) {
              if (/clip|hidden/.test(getComputedStyle(parent).overflowX)) {
                const box = parent.getBoundingClientRect();
                left = Math.max(left, box.left);
                right = Math.min(right, box.right);
              }
            }
            return width > 0 && right > left && (right > root.clientWidth + 1 || left < -1);
          })
          .map((el) => el.getAttribute("class") ?? el.tagName);
        return { scrollWidth: root.scrollWidth, clientWidth: root.clientWidth, clipped };
      });
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
      expect(clipped).toEqual([]);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      expect(errors).toEqual([]);
    });
  }

  test("controles interativos têm ao menos 24 px de altura", async ({ page }) => {
    for (const width of [320, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const small = await page.evaluate(() => [...document.querySelectorAll("a, button, summary, input")]
        .filter((el) => el.checkVisibility())
        .map((el) => ({ text: (el.textContent || el.getAttribute("aria-label") || "").trim(), box: el.getBoundingClientRect() }))
        .filter(({ box }) => box.height < 24 || box.width < 24)
        .map(({ text, box }) => `${text} ${Math.round(box.width)}x${Math.round(box.height)}`));
      expect(small, `largura ${width}`).toEqual([]);
    }
  });
});

test.describe("tema", () => {
  test("alterna e persiste após recarregar", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    const toggle = page.getByRole("button", { name: "Tema escuro" });
    await expect(html).toHaveAttribute("data-theme", "light");
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await toggle.click();
    await expect(html).toHaveAttribute("data-theme", "dark");
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await page.reload();
    await expect(html).toHaveAttribute("data-theme", "dark");
    await expect(page.getByRole("button", { name: "Tema escuro" })).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "Tema escuro" }).click();
    await page.reload();
    await expect(html).toHaveAttribute("data-theme", "light");
  });
});

test.describe("navegação", () => {
  test("links da navbar levam às seções e o cabeçalho permanece visível", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Navegação principal" }).first();
    for (const [label, id] of [["Como funciona", "como-funciona"], ["Funcionalidades", "funcionalidades"], ["Investimento", "investimento"], ["Perguntas frequentes", "perguntas-frequentes"]]) {
      await nav.getByRole("link", { name: label }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`#${id}`)).toBeInViewport();
      await expect(page.locator(".site-header")).toBeInViewport();
    }
  });

  test("menu mobile abre, fecha com Escape e fecha ao navegar", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const trigger = page.getByLabel("Menu de navegação");
    const panelLink = page.locator(".mobile-menu").getByRole("link", { name: "Investimento", exact: true });
    await expect(panelLink).toBeHidden();
    await trigger.click();
    await expect(panelLink).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(panelLink).toBeHidden();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await panelLink.click();
    await expect(panelLink).toBeHidden();
    await expect(page).toHaveURL(/#investimento$/);
    await expect(page.locator("#investimento")).toBeInViewport();
  });
});

test.describe("simulador", () => {
  const field = (page: Page, label: string) => page.locator("#simulador").getByLabel(label, { exact: false });

  test("calcula o cenário de exemplo", async ({ page }) => {
    await page.goto("/#simulador");
    const generate = page.getByRole("button", { name: "Gerar simulação" });
    const results = page.getByRole("dialog", { name: "Resultados estimados" });
    await expect(results).toBeHidden();
    await generate.click();
    await expect(results).toBeVisible();
    await expect(results).toContainText("R$ 4.320,00");
    await expect(results).toContainText("R$ 2.297,00");
    await expect(results).toContainText("R$ 2.023,00");
    await results.getByRole("button", { name: "Fechar resultados" }).click();
    await expect(results).toBeHidden();
    await expect(generate).toBeFocused();
  });

  test("valores zerados exibem saldo negativo igual à mensalidade", async ({ page }) => {
    await page.goto("/#simulador");
    for (const input of await page.locator("#simulador input").all()) await input.fill("0");
    await page.getByRole("button", { name: "Gerar simulação" }).click();
    const results = page.locator(".clinic-simulator__results");
    await expect(results).toContainText("R$ 997,00");
    await expect(results).toContainText("-R$ 997,00");
    await expect(page.locator(".simulation-chart__row--negative")).toHaveCount(1);
  });

  test("rejeita valores negativos e fora da faixa e restaura o exemplo", async ({ page }) => {
    await page.goto("/#simulador");
    const rate = field(page, "Taxa de agendamento");
    await rate.fill("-5");
    await expect(rate).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#simulador-bookingRate-error")).toBeVisible();
    await page.getByRole("button", { name: "Gerar simulação" }).click();
    await expect(page.getByRole("dialog", { name: "Resultados estimados" })).toBeHidden();
    await expect(rate).toBeFocused();
    await rate.fill("101");
    await expect(rate).toHaveAttribute("aria-invalid", "true");
    await page.getByRole("button", { name: "Restaurar valores de exemplo" }).click();
    await expect(rate).toHaveValue("30");
    await expect(rate).toHaveAttribute("aria-invalid", "false");
  });
});

test.describe("conteúdo comercial", () => {
  test("FAQ abre uma pergunta por vez", async ({ page }) => {
    await page.goto("/#perguntas-frequentes");
    const items = page.locator(".faq__item");
    await expect(items).toHaveCount(15);
    await items.nth(0).locator("summary").click();
    await expect(items.nth(0)).toHaveAttribute("open", "");
    await items.nth(2).locator("summary").click();
    await expect(items.nth(2)).toHaveAttribute("open", "");
    await expect(items.nth(0)).not.toHaveAttribute("open", "");
  });

  test("preço, verba de anúncios, tarifas e limites estão explícitos", async ({ page }) => {
    await page.goto("/");
    const investment = page.locator("#investimento");
    await expect(investment).toContainText("R$ 997,00");
    await expect(investment).toContainText("R$ 40,00 por dia");
    await expect(investment).toContainText("cobradas diretamente pela Meta, com valores variáveis");
    const text = (await page.locator("main").textContent()) ?? "";
    expect(text).toContain("WhatsApp exclusivo");
    expect(text).toContain("Google Agenda");
    expect(text).toContain("relatório mensal pelo WhatsApp");
    expect(text).toContain("apenas a questões administrativas");
    expect(text).not.toMatch(/garantimos|resultado garantido|depoimento/i);
  });

  test("CTAs apontam para destinos existentes ou HTTPS", async ({ page, request }) => {
    await page.goto("/");
    const hrefs = await page.locator("a[href]").evaluateAll((links) => links.map((a) => a.getAttribute("href")!));
    for (const href of hrefs) {
      if (href.startsWith("https://")) continue;
      if (/^\/[\w/-]+$/.test(href)) {
        expect((await request.get(href)).ok(), href).toBe(true);
        continue;
      }
      const id = href.replace(/^\/?#/, "");
      expect(href, href).toMatch(/^\/?(#[\w-]+)?$/);
      if (id && id !== "/") await expect(page.locator(`[id="${id}"]`), href).toHaveCount(1);
    }
  });
});

test.describe("SEO e segurança", () => {
  test("metadados, JSON-LD e cabeçalhos", async ({ page, request }) => {
    const response = await page.goto("/");
    const headers = response!.headers();
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("same-origin");
    expect(headers["x-powered-by"]).toBeUndefined();
    const nonce = headers["content-security-policy"].match(/'nonce-([^']+)'/)![1];
    // O navegador oculta o valor do nonce no DOM; a conferência usa o HTML recebido.
    const html = await response!.text();
    const scriptNonces = [...html.matchAll(/<script[^>]*\snonce="([^"]+)"/g)].map((match) => match[1]);
    expect(scriptNonces.length).toBeGreaterThan(1);
    expect(new Set(scriptNonces)).toEqual(new Set([nonce]));

    const second = await request.get("/");
    expect(second.headers()["content-security-policy"]).not.toContain(nonce);

    await expect(page).toHaveTitle("IAdonto | IA e captação de pacientes para clínicas odontológicas");
    await expect(page.locator("link[rel='canonical']")).toHaveAttribute("href", /^https:\/\/iadonto\.com\.br\/?$/);
    await expect(page.locator("meta[property='og:image']").first()).toHaveAttribute("content", /opengraph-image/);
    await expect(page.locator("h1")).toHaveCount(1);

    const graph = JSON.parse(await page.locator("script[type='application/ld+json']").innerText())["@graph"];
    const offer = graph.find((node: { "@type": string }) => node["@type"] === "Offer");
    expect(offer.priceSpecification.price).toBe(997);
    expect(offer.priceSpecification.priceCurrency).toBe("BRL");
  });

  test("404 responde com status e noindex", async ({ page }) => {
    const response = await page.goto("/pagina-inexistente");
    expect(response!.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Página não encontrada");
    const robots = await page.locator("meta[name='robots']").evaluateAll((metas) => metas.map((meta) => meta.getAttribute("content")));
    expect(robots.length).toBeGreaterThan(0);
    for (const content of robots) expect(content).toMatch(/noindex/);
  });

  test("robots.txt e sitemap respondem", async ({ request }) => {
    expect((await request.get("/robots.txt")).status()).toBe(200);
    expect((await request.get("/sitemap.xml")).status()).toBe(200);
    expect((await request.get("/opengraph-image")).headers()["content-type"]).toBe("image/png");
  });
});

test.describe("reformulação visual (referência aprovada)", () => {
  const center = (box: { x: number; width: number }) => box.x + box.width / 2;

  test("logotipo oficial na navbar e no rodapé, servido otimizado", async ({ page, request }) => {
    await page.goto("/");
    await expect(page.locator(".site-header .logo img")).toHaveAttribute("alt", "IAdonto");
    await expect(page.locator(".site-footer__badge")).toHaveAccessibleName("IAdonto");
    for (const logo of await page.locator(".logo img").all()) {
      await expect(logo).toHaveAttribute("src", /\/_next\/image\?url=%2Fassets%2Flogoiadonto\.png/);
    }
    const optimized = await request.get("/_next/image?url=%2Fassets%2Flogoiadonto.png&w=96&q=80", { headers: { Accept: "image/avif,image/webp,*/*" } });
    expect(optimized.headers()["content-type"]).toBe("image/avif");
    expect((await optimized.body()).length).toBeLessThan(20_000);
    expect((await request.get("/_next/image?url=%2Fassets%2Foutro.png&w=96&q=80")).status()).toBe(400);
  });

  test("banner dividido no desktop e centralizado no mobile, sem o gráfico inicial", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const content = (await page.locator(".hero__content").boundingBox())!;
    const visual = (await page.locator(".hero__visual").boundingBox())!;
    expect(content.x + content.width).toBeLessThanOrEqual(visual.x);
    expect(Math.abs(content.y - visual.y)).toBeLessThan(200);
    await expect(page.locator(".revenue-chart")).toHaveCount(0);
    await expect(page.locator("#simulador")).toBeVisible();

    await page.setViewportSize({ width: 390, height: 844 });
    const title = (await page.locator("#hero-title").boundingBox())!;
    const cta = (await page.locator(".hero__actions .button--primary").boundingBox())!;
    expect(Math.abs(center(title) - 195)).toBeLessThan(2);
    expect(Math.abs(center(cta) - 195)).toBeLessThan(2);
  });

  test("CTAs em pílula com degradê e círculo com ícone", async ({ page }) => {
    await page.goto("/");
    const primary = page.locator(".hero__actions .button--primary");
    expect(await primary.evaluate((el) => getComputedStyle(el).backgroundImage)).toContain("linear-gradient");
    expect(await primary.evaluate((el) => parseFloat(getComputedStyle(el).borderRadius))).toBeGreaterThan(100);
    await expect(primary.locator(".button__icon")).toHaveCount(1);
  });

  test("seis problemas em 3 colunas no desktop e 1 coluna em 390 px", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const boxes = page.locator(".pillar-grid > li");
    await expect(boxes).toHaveCount(6);
    await expect(boxes.nth(5)).toContainText("Conversas sem continuidade");
    const rects = await boxes.evaluateAll((items) => items.map((item) => item.getBoundingClientRect()).map(({ x, y, width }) => ({ x: Math.round(x), y: Math.round(y), width: Math.round(width) })));
    expect(new Set(rects.map(({ y }) => y)).size).toBe(2);
    expect(new Set(rects.map(({ x }) => x)).size).toBe(3);
    expect(new Set(rects.map(({ width }) => width)).size).toBe(1);
    await page.setViewportSize({ width: 390, height: 844 });
    expect(new Set(await boxes.evaluateAll((items) => items.map((item) => Math.round(item.getBoundingClientRect().x)))).size).toBe(1);
  });

  test("passo a passo com quatro etapas", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".process-steps > li")).toHaveCount(4);
    await expect(page.locator(".process-steps")).toContainText("Confirmação e lembrete");
  });

  test("mockup da Clínica Sorriso com a conversa ilustrativa em texto", async ({ page }) => {
    await page.goto("/");
    const phone = page.locator(".phone");
    await expect(phone).toContainText("Clínica Sorriso");
    await expect(phone).toContainText("Simulação ilustrativa");
    const bubbles = phone.locator(".phone__bubble");
    await expect(bubbles).toHaveCount(6);
    await expect(bubbles.first()).toContainText("Gostaria de agendar uma avaliação odontológica");
    await expect(bubbles.last()).toContainText("Esperamos você na Clínica Sorriso");
    await expect(page.locator(".phone__bubble--out")).toHaveCount(3);
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const box = (await phone.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
  });

  test("relatório, simulador e FAQ mantêm o alinhamento interno à esquerda", async ({ page }) => {
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      for (const selector of [".report-card__rows dt", ".faq__item summary", ".clinic-simulator__field label", ".plan__deliverables li"]) {
        expect(await page.locator(selector).first().evaluate((el) => getComputedStyle(el).textAlign), `${selector} em ${width}px`).not.toBe("center");
      }
      for (const selector of ["#simulador-title", "#faq-title", "#investment-title"]) {
        const box = (await page.locator(selector).boundingBox())!;
        expect(Math.abs(center(box) - width / 2), `${selector} em ${width}px`).toBeLessThan(2);
      }
    }
  });

  test("rodapé mobile centralizado", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const centers = await page.locator(".site-footer__badge, .site-footer nav h2, .site-footer__legal p").evaluateAll((items) => items.map((item) => { const r = item.getBoundingClientRect(); return r.x + r.width / 2; }));
    for (const value of centers) expect(Math.abs(value - 195)).toBeLessThan(2);
  });
});
