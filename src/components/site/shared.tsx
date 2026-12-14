import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
export function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Josué, início">
      <span className="brand-symbol" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="brand-name">
        Josué<span className="brand-tag">Pisos Vinílicos e Laminados</span>
      </span>
    </a>
  );
}
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function QuoteButton({
  children = "Solicitar orçamento",
  className = "",
  icon = true,
}: {
  children?: ReactNode;
  className?: string;
  icon?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  return (
    <div
      ref={ref}
      className="inline-flex"
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.transform = `translate(${(event.clientX - box.left - box.width / 2) * 0.07}px, ${(event.clientY - box.top - box.height / 2) * 0.1}px)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      <Button asChild variant="premium" className={className}>
        <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">
          {icon && <MessageCircle />}
          {children}
        </a>
      </Button>
    </div>
  );
}
