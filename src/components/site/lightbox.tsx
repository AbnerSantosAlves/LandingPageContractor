import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { projects } from "./content";
export function Lightbox({
  index,
  setIndex,
}: {
  index: number | null;
  setIndex: (index: number | null) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (index === null) return;
    const previousFocus = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIndex(null);
      if (event.key === "ArrowRight") setIndex((index + 1) % projects.length);
      if (event.key === "ArrowLeft") setIndex((index + projects.length - 1) % projects.length);
      if (event.key === "Tab") {
        const controls = Array.from(
          document.querySelectorAll<HTMLButtonElement>(".lightbox button"),
        );
        const first = controls.at(0),
          last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [index, setIndex]);
  const project = index === null ? undefined : projects[index];
  return (
    <AnimatePresence>
      {project && index !== null && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIndex(null)}
        >
          <Button
            ref={closeRef}
            className="lightbox-close"
            variant="glass"
            aria-label="Fechar fotografia"
            onClick={() => setIndex(null)}
          >
            <X />
          </Button>
          <Button
            variant="glass"
            className="lightbox-prev"
            aria-label="Fotografia anterior"
            onClick={(event) => {
              event.stopPropagation();
              setIndex((index + projects.length - 1) % projects.length);
            }}
          >
            <ArrowLeft />
          </Button>
          <motion.img
            key={project.image}
            src={project.image}
            alt={project.title}
            initial={{ opacity: 0.4, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(event) => event.stopPropagation()}
          />
          <Button
            variant="glass"
            className="lightbox-next"
            aria-label="Próxima fotografia"
            onClick={(event) => {
              event.stopPropagation();
              setIndex((index + 1) % projects.length);
            }}
          >
            <ArrowRight />
          </Button>
          <div className="lightbox-caption">
            {project.title}
            <span>
              Imagem demonstrativa · {index + 1} de {projects.length}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
