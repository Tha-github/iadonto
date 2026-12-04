import { getImageProps } from "next/image";
import { product } from "@/config/product";
import { withBasePath } from "@/config/site";

// Arquivo oficial, servido em tamanhos reduzidos pelo otimizador do Next.js sem alterar o original.
// O atributo style gerado pelo Next.js é descartado porque a CSP bloqueia estilos em atributos.
const { props: generated } = getImageProps({
  src: withBasePath("/assets/logoiadonto.png"),
  alt: product.brand,
  width: 5000,
  height: 5000,
  quality: 80,
  sizes: "72px",
  loading: "eager",
});
const image = Object.fromEntries(Object.entries(generated).filter(([name]) => name !== "style")) as Omit<typeof generated, "style">;

// decorative: use quando o nome da marca já aparece em texto ao lado.
export function Logo({ className = "", decorative = false }: { className?: string; decorative?: boolean }) {
  return (
    <span className={`logo ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- props gerados por getImageProps */}
      <img {...image} alt={decorative ? "" : product.brand} decoding="async" />
    </span>
  );
}
