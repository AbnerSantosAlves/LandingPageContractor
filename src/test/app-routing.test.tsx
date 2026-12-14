import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { beforeAfterVideos, galleryVideos, projects, services } from "@/components/site/content";
import App from "../routes/index";

describe("Application", () => {
  it("renders the single-page experience and its section navigation", () => {
    render(<App />);

    expect(screen.getByRole("navigation", { name: "Navegação principal" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Serviços" })).toHaveAttribute("href", "#servicos");
    expect(screen.getByRole("link", { name: "Acesse o Instagram do Josué" })).toHaveAttribute(
      "href",
      "https://www.instagram.com/josue_vinilico.e.laminados/",
    );
    expect(document.getElementById("inicio")).toBeInTheDocument();
    expect(document.getElementById("contato")).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: /Ambiente contemporâneo com piso amadeirado/ }),
    ).toHaveAttribute("src", expect.stringContaining("interior-hero.jpg"));
    expect(
      screen.getByRole("img", { name: /Preparação de contrapiso com ferramenta de nivelamento/ }),
    ).toHaveAttribute("src", expect.stringContaining("subfloor.jpg"));
    expect(services[0]?.image).toContain("3da211b0-7ec7-4782-8b9c-23d8c4b8ee4e");
    expect(services[1]?.image).toContain("0d15da31-7d84-4764-baab-34fd603321a8");
    expect(services[3]?.image).toMatch(/rodape/i);
    expect(projects.length).toBeGreaterThan(0);
    expect(galleryVideos.length).toBeGreaterThan(0);
    expect(screen.getByRole("region", { name: "Galeria de fotos e vídeos" })).toHaveAttribute(
      "aria-roledescription",
      "carousel",
    );
    expect(screen.getByRole("button", { name: "Mídia anterior" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Próxima mídia" })).toBeInTheDocument();
    expect(beforeAfterVideos.map((video) => video.title)).toEqual(["Antes", "Depois"]);
    expect(document.querySelectorAll("#projetos .gallery-carousel img")).toHaveLength(
      projects.length,
    );
    expect(
      document.querySelectorAll("#projetos .gallery-carousel video[controls]"),
    ).toHaveLength(galleryVideos.length);
    expect(
      document.querySelectorAll("#projetos .before-after video[controls]"),
    ).toHaveLength(2);
    expect(screen.getByRole("heading", { name: "Resultado antes e depois" })).toBeInTheDocument();
  });
});
