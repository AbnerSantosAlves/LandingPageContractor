import hero from "@/assets/interior-hero.jpg.asset.json";
import dining from "@/assets/interior-dining.jpg.asset.json";
import detail from "@/assets/interior-detail.jpg.asset.json";
import subfloor from "@/assets/subfloor.jpg.asset.json";
export const images = { hero: hero.url, dining: dining.url, detail: detail.url };
export const services = [
  {
    title: "Pisos Vinílicos",
    description:
      "Conforto, praticidade e sofisticação. Uma instalação precisa para valorizar cada ambiente.",
    image: hero.url,
  },
  {
    title: "Pisos Laminados",
    description: "A beleza da madeira com atenção especial ao alinhamento, encaixe e acabamento.",
    image: dining.url,
  },
  {
    title: "Preparação do Contrapiso",
    description: "Uma base bem preparada e nivelada para um resultado uniforme e duradouro.",
    image: subfloor.url,
  },
  {
    title: "Rodapés e Acabamentos",
    description: "O cuidado nos últimos detalhes que faz toda a diferença no resultado final.",
    image: detail.url,
  },
];
export const projects = [
  {
    title: "Essência contemporânea",
    category: "Piso vinílico · Ambiente residencial",
    image: hero.url,
  },
  {
    title: "Naturalmente acolhedor",
    category: "Piso laminado · Sala de jantar",
    image: dining.url,
  },
  {
    title: "Precisão em cada encontro",
    category: "Rodapés · Detalhes de acabamento",
    image: detail.url,
  },
];
export const steps = [
  {
    title: "Primeiro contato",
    description: "Você conta o que precisa e como imagina seu ambiente.",
  },
  { title: "Avaliação", description: "Analisamos o espaço e as condições para a instalação." },
  {
    title: "Orçamento",
    description: "Uma proposta clara, adequada às necessidades do seu projeto.",
  },
  {
    title: "Instalação",
    description: "Execução profissional, com precisão e cuidado em cada etapa.",
  },
  { title: "Finalização", description: "Seu ambiente pronto, com cada detalhe bem resolvido." },
];
