import hero from "@/assets/interior-hero.jpg";
import dining from "@/assets/interior-dining.jpg";
import detail from "@/assets/interior-detail.jpg";
import subfloor from "@/assets/subfloor.jpg";
import vinylFloor from "@/assets/Josué - Fotos/3da211b0-7ec7-4782-8b9c-23d8c4b8ee4e.jfif";
import baseboard from "@/assets/imagem - rodape paredes.png";
import laminateFloor from "@/assets/Josué - Fotos/0d15da31-7d84-4764-baab-34fd603321a8.jfif";
import beforeVideo from "@/assets/Antes.mp4";
import afterVideo from "@/assets/Depois.mp4";
export const images = { hero, dining, detail };
export const services = [
  {
    title: "Pisos Vinílicos",
    imageAlt: "Piso vinílico instalado, foto da galeria",
    description:
      "Conforto, praticidade e sofisticação. Uma instalação precisa para valorizar cada ambiente.",
    image: vinylFloor,
  },
  {
    title: "Pisos Laminados",
    imageAlt: "Piso laminado instalado, foto da galeria",
    description: "A beleza da madeira com atenção especial ao alinhamento, encaixe e acabamento.",
    image: laminateFloor,
  },
  {
    title: "Preparação do Contrapiso",
    imageAlt: "Preparação de contrapiso com ferramenta de nivelamento, imagem demonstrativa",
    description: "Uma base bem preparada e nivelada para um resultado uniforme e duradouro.",
    image: subfloor,
  },
  {
    title: "Rodapés e Acabamentos",
    imageAlt: "Rodapé instalado junto à parede, foto da galeria",
    description: "O cuidado nos últimos detalhes que faz toda a diferença no resultado final.",
    image: baseboard,
  },
];
const galleryMedia = Object.entries(
  import.meta.glob<string>("../../assets/Josué - Fotos/*.{jfif,mp4}", {
    eager: true,
    import: "default",
    query: "?url",
  }),
).sort(([first], [second]) => first.localeCompare(second));

export const projects = galleryMedia
  .filter(([path]) => path.endsWith(".jfif"))
  .map(([, image], index) => ({
    title: `Foto ${String(index + 1).padStart(2, "0")}`,
    category: "Galeria de fotos",
    image,
  }));

export const galleryVideos = galleryMedia
  .filter(([path]) => path.endsWith(".mp4"))
  .map(([, video], index) => ({
    title: `Vídeo ${String(index + 1).padStart(2, "0")}`,
    source: video,
  }));

export const beforeAfterVideos = [
  { title: "Antes", source: beforeVideo },
  { title: "Depois", source: afterVideo },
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
