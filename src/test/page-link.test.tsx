import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { describe, expect, it } from "vitest";
import PageLink from "@/components/page/PageLink";

const Where = () => <span data-testid="where">{useLocation().pathname}</span>;

const renderLink = (href: string) =>
  render(
    <MemoryRouter initialEntries={["/solucoes/careverse"]}>
      <Routes>
        <Route path="*" element={<><PageLink href={href}>Ir</PageLink><Where /></>} />
      </Routes>
    </MemoryRouter>,
  );

describe("PageLink", () => {
  it("rota do app vai pelo roteador (sem recarregar a página)", () => {
    renderLink("/contato");
    const link = screen.getByRole("link", { name: "Ir" });
    expect(fireEvent.click(link)).toBe(false); // o roteador cancelou a navegação nativa
    expect(screen.getByTestId("where")).toHaveTextContent("/contato");
  });

  it("landing encaminhada pela Vercel (/lp/careverse/) navega de verdade, fora do roteador", () => {
    renderLink("/lp/careverse/#demonstracao");
    const link = screen.getByRole("link", { name: "Ir" });
    expect(link).toHaveAttribute("href", "/lp/careverse/#demonstracao");
    expect(link).not.toHaveAttribute("target");
    expect(fireEvent.click(link)).toBe(true); // clique segue para o navegador, que chega ao rewrite
    expect(screen.getByTestId("where")).toHaveTextContent("/solucoes/careverse");
  });
});
