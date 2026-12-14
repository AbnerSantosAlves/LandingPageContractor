import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Crosshair,
  Instagram,
  Layers3,
  MapPin,
  Menu,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  beforeAfterVideos,
  galleryVideos,
  images,
  projects,
  services,
  steps,
} from "@/components/site/content";
import { Brand, QuoteButton, Reveal } from "@/components/site/shared";
import { Lightbox } from "@/components/site/lightbox";
import { siteConfig } from "@/lib/site-config";
const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Contato", href: "#contato" },
];
const differences = [
  {
    icon: Crosshair,
    title: "Precisão nos detalhes",
    text: "Alinhamento, encaixe e cortes executados com o cuidado que o seu espaço merece.",
  },
  {
    icon: Clock3,
    title: "Compromisso com prazos",
    text: "Planejamento e respeito ao seu tempo, do primeiro contato à entrega.",
  },
  {
    icon: ShieldCheck,
    title: "Acabamento profissional",
    text: "Técnica e atenção em cada encontro, rodapé e detalhe da instalação.",
  },
  {
    icon: MessageCircle,
    title: "Atendimento personalizado",
    text: "Escuta atenta e orientação para encontrar a solução ideal para o seu projeto.",
  },
];
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);
  return (
    <>
      <header className="site-header">
        <div className="shell">
          <div className="header-inner">
            <Brand />
            <nav className="nav-links" aria-label="Navegação principal">
              {navigation.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="header-actions">
              <a
                className="header-instagram"
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Acesse o Instagram do Josué"
                title="Instagram"
              >
                <Instagram aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <QuoteButton className="header-quote" />
              <Button
                variant="minimal"
                size="icon"
                className="mobile-toggle"
                aria-label="Abrir menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
              >
                <Menu />
              </Button>
            </div>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: reduced ? 0 : 0.4 }}
          >
            <div className="mobile-menu-top">
              <Brand />
              <Button
                variant="minimal"
                size="icon"
                aria-label="Fechar menu"
                onClick={() => setMenuOpen(false)}
              >
                <X />
              </Button>
            </div>
            <nav className="mobile-menu-links" aria-label="Navegação móvel">
              {navigation.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
            </nav>
            <QuoteButton />
          </motion.div>
        )}
      </AnimatePresence>
      <main>
        <section id="inicio" className="hero" ref={heroRef}>
          <motion.img
            className="hero-photo"
            src={images.hero}
            alt="Ambiente contemporâneo com piso amadeirado e acabamento preciso, imagem demonstrativa"
            fetchPriority="high"
            style={{ y: reduced ? 0 : imageY }}
          />
          <div className="hero-shade" />
          <div className="hero-bottom" />
          <div className="shell hero-content">
            <Reveal>
              <div className="eyebrow">Excelência do primeiro ao último detalhe</div>
              <h1>
                O acabamento que
                <br /> <strong>transforma</strong> seu
                <br />
                ambiente.
              </h1>
              <p className="hero-description">
                Instalação profissional de pisos vinílicos e laminados,
                <br className="hidden md:block" /> com precisão nos detalhes e excelência em cada
                acabamento.
              </p>
              <div className="hero-actions">
                <QuoteButton />
                <Button asChild variant="glass">
                  <a href="#servicos">
                    Conhecer serviços <ArrowUpRight />
                  </a>
                </Button>
              </div>
              <div className="hero-assurance">
                <span>
                  <Check /> Instalação especializada
                </span>
                <span>
                  <Check /> Acabamento impecável
                </span>
              </div>
            </Reveal>
          </div>
          <div className="hero-foot">
            <a href="#servicos" className="scroll-label" aria-label="Explorar serviços">
              Explore cada detalhe <ArrowDown />
            </a>
            <span className="hero-location">
              <MapPin /> São Paulo <span aria-hidden="true"> · </span> Imagem demonstrativa
            </span>
          </div>
        </section>
        <div className="expertise-strip">
          <div className="shell expertise-inner">
            <p className="strip-intro">
              Sua escolha.
              <br />
              Nossa especialidade.
            </p>
            <span className="strip-item">
              <Layers3 /> Pisos vinílicos
            </span>
            <span className="strip-item">
              <Ruler /> Pisos laminados
            </span>
            <span className="strip-item">
              <ShieldCheck /> Preparação de contrapiso
            </span>
            <span className="strip-item">
              <Sparkles /> Rodapés e acabamentos
            </span>
          </div>
        </div>
        <section id="servicos" className="section shell">
          <Reveal className="section-heading">
            <div>
              <div className="eyebrow">O que fazemos</div>
              <h2>
                A base de um ambiente
                <br />
                <em>extraordinário.</em>
              </h2>
            </div>
            <p className="section-description">
              Da preparação à finalização, técnica e cuidado em cada etapa. Soluções que unem
              estética, conforto e durabilidade.
            </p>
          </Reveal>
          <div className="services-grid">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.08} className="service">
                <a
                  className="service-link"
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Solicitar orçamento para ${service.title}`}
                >
                  <div className="service-image">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                    />
                    <span className="service-number">0{index + 1}</span>
                  </div>
                  <div className="service-title">
                    <h3>{service.title}</h3>
                    <ArrowUpRight />
                  </div>
                  <p>{service.description}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </section>
        <section id="projetos" className="section projects-section">
          <div className="shell">
            <Carousel
              className="gallery-carousel"
              opts={{ align: "start", containScroll: "trimSnaps" }}
              aria-label="Galeria de fotos e vídeos"
            >
              <Reveal className="section-heading gallery-heading">
                <div>
                  <div className="eyebrow">Registros do nosso trabalho</div>
                  <h2>
                    Cada detalhe
                    <br />
                    <em>faz a diferença.</em>
                  </h2>
                </div>
                <p className="section-description">
                  Fotos e vídeos de pisos, acabamentos e etapas de instalação.
                </p>
                <div className="gallery-controls">
                  <CarouselPrevious
                    variant="minimal"
                    className="gallery-control"
                    aria-label="Mídia anterior"
                  />
                  <CarouselNext
                    variant="minimal"
                    className="gallery-control"
                    aria-label="Próxima mídia"
                  />
                </div>
              </Reveal>
              <CarouselContent className="gallery-track">
                {projects.map((project, index) => (
                  <CarouselItem className="gallery-slide" key={project.title}>
                    <Button
                      variant="minimal"
                      className="project"
                      onClick={() => setPhotoIndex(index)}
                      aria-label={`Ampliar fotografia: ${project.title}`}
                    >
                      <img src={project.image} alt={`${project.title} da galeria`} loading="lazy" />
                      <div className="project-overlay">
                        <div>
                          <h3>{project.title}</h3>
                          <p>{project.category}</p>
                        </div>
                        <ArrowUpRight />
                      </div>
                    </Button>
                  </CarouselItem>
                ))}
                {galleryVideos.map((video) => (
                  <CarouselItem className="gallery-slide" key={video.source}>
                    <div className="project project-video">
                      <video
                        src={video.source}
                        controls
                        preload="metadata"
                        playsInline
                        aria-label={video.title}
                      />
                      <span className="project-video-label">{video.title}</span>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
            <p className="gallery-note">Fotos e vídeos da galeria de Josué.</p>
            <div className="before-after">
              <div className="before-after-heading">
                <div>
                  <div className="eyebrow">A transformação em detalhes</div>
                  <h3>Resultado antes e depois</h3>
                </div>
                <p>Veja a diferença que uma instalação cuidadosa faz no ambiente.</p>
              </div>
              <div className="before-after-grid">
                {beforeAfterVideos.map((video) => (
                  <div className="before-after-card" key={video.title}>
                    <video
                      src={video.source}
                      controls
                      preload="metadata"
                      playsInline
                      aria-label={`Resultado ${video.title.toLowerCase()}`}
                    />
                    <span className="before-after-label">{video.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="diferenciais" className="section shell">
          <div className="differences">
            <Reveal>
              <div className="eyebrow">Nosso compromisso</div>
              <h2>
                Não é apenas instalar.
                <br />É entregar um
                <br />
                <em>acabamento impecável.</em>
              </h2>
              <p className="section-description mt-6">
                Porque um resultado excepcional não acontece por acaso. Ele é construído com
                atenção, técnica e respeito pelo seu projeto.
              </p>
            </Reveal>
            <div className="difference-list">
              {differences.map((item, index) => (
                <Reveal key={item.title} className="difference" delay={index * 0.08}>
                  <item.icon />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section id="processo" className="section process-section">
          <div className="shell">
            <Reveal className="section-heading">
              <div>
                <div className="eyebrow">Do primeiro contato à entrega</div>
                <h2>
                  Seu novo ambiente.
                  <br />
                  <em>Sem complicações.</em>
                </h2>
              </div>
              <p className="section-description">
                Um processo transparente e bem planejado, para você acompanhar cada passo com
                tranquilidade.
              </p>
            </Reveal>
            <div className="process-grid">
              <motion.div
                className="process-line"
                initial={{ scaleX: reduced ? 1 : 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4 }}
              />
              {steps.map((step, index) => (
                <Reveal className="step" key={step.title} delay={index * 0.1}>
                  <span className="step-number">0{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section className="section shell">
          <Reveal className="reviews">
            <div>
              <div className="eyebrow">Experiências que importam</div>
              <h2>
                A confiança se constrói
                <br />
                <em>em cada entrega.</em>
              </h2>
            </div>
            <div className="reviews-placeholder">
              <div className="reviews-stars" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} />
                ))}
              </div>
              <p>
                Este espaço é dedicado às experiências de nossos clientes. Em breve, avaliações
                reais de quem confiou seu ambiente ao Josué.
              </p>
            </div>
          </Reveal>
        </section>
        <section id="contato" className="cta-section">
          <img
            className="cta-photo"
            src={images.dining}
            alt="Sala de jantar com piso laminado, imagem demonstrativa"
            loading="lazy"
          />
          <div className="cta-shade" />
          <Reveal className="shell cta-content">
            <div className="eyebrow">Vamos transformar seu espaço?</div>
            <h2>
              Seu ambiente merece um
              <br />
              <em>novo nível de acabamento.</em>
            </h2>
            <p>
              Transforme seu espaço com uma instalação profissional de pisos vinílicos e laminados.
            </p>
            <QuoteButton>
              FAZER MEU ORÇAMENTO <ArrowUpRight />
            </QuoteButton>
          </Reveal>
        </section>
      </main>
      <footer className="footer shell">
        <div className="footer-grid">
          <div>
            <Brand />
            <p className="footer-about">
              Precisão nos detalhes. Excelência em cada acabamento. Pisos que transformam ambientes.
            </p>
          </div>
          <div>
            <h3>Especialidades</h3>
            <div className="footer-links">
              {services.map((service) => (
                <a href="#servicos" key={service.title}>
                  {service.title}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3>Vamos conversar</h3>
            <div className="footer-links">
              <a
                className="footer-contact"
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle /> {siteConfig.whatsappDisplayNumber}
              </a>
              <a
                className="footer-contact"
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram /> Instagram <ArrowUpRight />
              </a>
            </div>
          </div>
          <div>
            <h3>Onde atendemos</h3>
            <p className="footer-contact">
              <MapPin /> São Paulo
            </p>
            <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">
              Consulte disponibilidade <ArrowUpRight className="inline size-3" />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Josué. Todos os direitos reservados.</span>
          <span>Feito com o mesmo cuidado de cada acabamento.</span>
        </div>
      </footer>
      <Button
        asChild
        variant="premium"
        className="whatsapp-float"
        title="Conversar com Josué pelo WhatsApp"
      >
        <a
          href={siteConfig.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar com Josué pelo WhatsApp"
        >
          <MessageCircle />
        </a>
      </Button>
      <Lightbox index={photoIndex} setIndex={setPhotoIndex} />
    </>
  );
}
