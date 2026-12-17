import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import App from "@/App";
import ViabilityCalculator from "@/components/page/ViabilityCalculator";
import { niches } from "@/data/pages/niches";
import { canonicalUrl, publicRoutes } from "@/data/routes";

afterEach(cleanup);

const read = (file: string) => fs.readFileSync(path.join(process.cwd(), file), "utf8");
const flat = (text: string | null) => (text ?? "").replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
const renderAt = (url: string) => {
  window.history.pushState({}, "", url);
  return render(<App />);
};

const setup = () =>
  render(
    <HelmetProvider>
      <MemoryRouter>
        <ViabilityCalculator nicheName="Ortopedia" nicheText="ortopedia" />
      </MemoryRouter>
    </HelmetProvider>,
  );
const fill = (exams: string, value: string) => {
  fireEvent.change(screen.getByLabelText("Exames por mês"), { target: { value: exams } });
  fireEvent.change(screen.getByLabelText("Valor médio por exame (R$)"), { target: { value } });
};
const result = () => screen.getByRole("status");

describe("calculadora A conta", () => {
  it("nasce vazia, sem valor padrão, com campos numéricos ligados aos rótulos e a ressalva visível", () => {
    setup();
    const exams = screen.getByLabelText("Exames por mês") as HTMLInputElement;
    const value = screen.getByLabelText("Valor médio por exame (R$)") as HTMLInputElement;
    for (const input of [exams, value]) {
      // Campo de texto: o type="number" do navegador lê "1.200" como 1,2 e some com a vírgula decimal.
      expect(input).toHaveAttribute("type", "text");
      expect(input.value).toBe("");
    }
    expect(exams).toHaveAttribute("inputmode", "numeric");
    expect(value).toHaveAttribute("inputmode", "decimal");
    expect(flat(result().textContent)).toBe("");
    expect(screen.getByText(/Conta com os seus números, não é promessa de resultado\. Custos, impostos, financiamento e operação entram no estudo de viabilidade\./)).toBeVisible();
    expect(result()).toHaveAttribute("aria-live", "polite");
  });

  it("calcula 70 x 900 = R$ 63.000,00 por mês e R$ 756.000,00 em 12 meses", () => {
    setup();
    fill("70", "900");
    expect(flat(result().textContent)).toContain("Receita estimada por mês");
    expect(flat(result().textContent)).toContain("R$ 63.000,00");
    expect(flat(result().textContent)).toContain("em 12 meses");
    expect(flat(result().textContent)).toContain("R$ 756.000,00");
  });

  it("não mostra resultado com só uma entrada, com zero, negativo ou fração de exame", () => {
    setup();
    fill("70", "");
    expect(flat(result().textContent)).toBe("");
    for (const [a, b] of [["0", "900"], ["70", "0"], ["-5", "900"], ["70", "-900"], ["2,5", "900"], ["", ""]]) {
      fill(a, b);
      expect(flat(result().textContent), `${a} x ${b}`).toBe("");
    }
    expect(screen.getByLabelText("Exames por mês")).toHaveAttribute("aria-invalid", "false");
    fill("-5", "900");
    expect(screen.getByLabelText("Exames por mês")).toHaveAttribute("aria-invalid", "true");
  });

  it("entende o formato brasileiro: ponto de milhar e vírgula decimal", () => {
    setup();
    for (const [a, b, mes, msg] of [
      ["1.000", "900", "R$ 900.000,00", "1.000 exames por mês a R$ 900,00"],
      ["70", "1.200", "R$ 84.000,00", "70 exames por mês a R$ 1.200,00"],
      ["70", "1.200,00", "R$ 84.000,00", "70 exames por mês a R$ 1.200,00"],
      ["70", "900,50", "R$ 63.035,00", "70 exames por mês a R$ 900,50"],
      ["70", "R$ 900", "R$ 63.000,00", "70 exames por mês a R$ 900,00"],
      [" 70 ", "900.5", "R$ 63.035,00", "70 exames por mês a R$ 900,50"],
    ]) {
      fill(a, b);
      expect(flat(result().textContent), `${a} x ${b}`).toContain(mes);
      expect(screen.getByRole("button", { name: /Receber o estudo de viabilidade/ }).getAttribute("data-message"), `${a} x ${b}`).toContain(msg);
    }
  });

  it("avisa texto, centavos de menos e números absurdos em vez de calcular", () => {
    setup();
    for (const [a, b, bad] of [
      ["abc", "900", "Exames por mês"],
      ["70", "abc", "Valor médio por exame (R$)"],
      ["70", "0,004", "Valor médio por exame (R$)"],
      ["99999999999999999999", "900", "Exames por mês"],
      ["70", "99999999999", "Valor médio por exame (R$)"],
      ["1.0000", "900", "Exames por mês"],
    ]) {
      fill(a, b);
      expect(flat(result().textContent), `${a} x ${b}`).toBe("");
      expect(screen.getByLabelText(bad), `${a} x ${b}`).toHaveAttribute("aria-invalid", "true");
      expect(screen.getByRole("button", { name: /Receber o estudo de viabilidade/ })).toHaveAttribute(
        "data-message",
        "Quero o estudo de viabilidade de uma ressonância para ortopedia.",
      );
    }
  });

  it("o botão abre o formulário e leva os números no assunto", () => {
    setup();
    const button = screen.getByRole("button", { name: /Receber o estudo de viabilidade/ });
    expect(button).toHaveAttribute("data-message", "Quero o estudo de viabilidade de uma ressonância para ortopedia.");
    // O título do assunto vai para o lead e para o e-mail: sem a conta, só o nicho.
    expect(button).toHaveAttribute("data-topic", "Estudo de viabilidade – Ortopedia");
    fill("70", "900");
    expect(screen.getByRole("button", { name: /Receber o estudo de viabilidade/ })).toHaveAttribute(
      "data-message",
      "Quero o estudo de viabilidade de uma ressonância para ortopedia. Minha conta: 70 exames por mês a R$ 900,00 por exame.",
    );
    expect(screen.getByRole("button", { name: /Receber o estudo de viabilidade/ })).toHaveAttribute(
      "data-topic",
      "Estudo de viabilidade – Ortopedia: 70 exames por mês a R$ 900,00",
    );
    fireEvent.click(screen.getByRole("button", { name: /Receber o estudo de viabilidade/ }));
    const dialog = document.querySelector("dialog")!;
    expect(dialog).toHaveAttribute("open");
    expect((within(dialog).getByRole("combobox", { name: /Assunto/ }) as HTMLSelectElement).value).toBe("comprar");
  });
});

describe("páginas de nicho: dados", () => {
  it("não trazem número de receita, nome de cliente nem promessa", () => {
    const all = JSON.stringify(niches);
    expect(all).not.toMatch(/R\$|\b63\.000|756\.000|70 exames|900/);
    expect(all).not.toMatch(/Pedra Branca|Futuremed|Santa In[eê]s|Sert[aã]o|Brusque|InMED|Unirad/i);
    expect(all).not.toMatch(/garantid|previne|payback|retorno/i);
  });

  it("as rotas estão nas públicas e no sitemap", () => {
    for (const route of ["/solucoes/ortopedia", "/solucoes/clinicas-de-imagem"]) {
      expect(publicRoutes).toContain(route);
      expect(read("public/sitemap.xml")).toContain(`<loc>https://www.hexamedical.com.br${route}</loc>`);
    }
  });
});

describe.each([
  ["ortopedia", "A ressonância dentro da clínica: o paciente faz o exame e segue o tratamento com você.", ["/solucoes/o-scan-smart", "/solucoes/s-scan-open", "/solucoes/g-scan"]],
  ["clinicas-de-imagem", "Ressonância aberta que cabe na sua estrutura: deixe de mandar exame para fora.", ["/solucoes/magnifico-open", "/solucoes/s-scan-open", "/solucoes/swiftmr"]],
])("página de nicho %s", (slug, promise, links) => {
  it("monta a promessa, a ordem das seções, o canonical, os modelos e a calculadora", async () => {
    const { container } = renderAt(`/solucoes/${slug}`);
    const h1 = await screen.findByRole("heading", { level: 1 }, { timeout: 8000 });
    expect(h1).toHaveTextContent(promise);
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute("href", canonicalUrl(`/solucoes/${slug}`));
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")?.length).toBeGreaterThan(40);
    const titles = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    const order = ["O que muda na sua clínica", "A conta", "Equipamento indicado", "Do projeto à manutenção", "Perguntas frequentes"].map((t) => titles.indexOf(t));
    expect(order.every((i) => i >= 0), titles.join("|")).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    const hrefs = Array.from(container.querySelectorAll(".page a")).map((a) => a.getAttribute("href"));
    for (const href of links) expect(hrefs, href).toContain(href);
    expect(screen.getByLabelText("Exames por mês")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Receber o estudo de viabilidade/ })).toBeInTheDocument();
  });
});

describe("página de nicho: conteúdo específico", () => {
  it("clínicas de imagem cita o SwiftMR com a frase já publicada e a manutenção multimarcas", async () => {
    const { container } = renderAt("/solucoes/clinicas-de-imagem");
    await screen.findByRole("heading", { level: 1 }, { timeout: 8000 });
    const text = flat(container.querySelector(".page")!.textContent);
    expect(text).toContain("reduz o tempo de digitalização e melhora a qualidade da imagem da ressonância magnética, sem precisar trocar o hardware");
    expect(text).toMatch(/diversos fabricantes/);
    expect(text).toMatch(/contratos?/i);
  });

  it("o hub de soluções traz as duas páginas numa seção por perfil de cliente", async () => {
    renderAt("/solucoes");
    const section = (await screen.findByRole("heading", { level: 2, name: "Por perfil de cliente" }, { timeout: 8000 })).closest("section")!;
    expect(within(section).getByRole("heading", { level: 3, name: "Ortopedia" }).closest("a")).toHaveAttribute("href", "/solucoes/ortopedia");
    expect(within(section).getByRole("heading", { level: 3, name: "Clínicas de imagem" }).closest("a")).toHaveAttribute("href", "/solucoes/clinicas-de-imagem");
  });
});
