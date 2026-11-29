import { ArrowRight } from "lucide-react";

/* Embaixo de um carrossel (lib/carrossel.ts): o trilho fino com o traço
   que anda junto com a rolagem e, abaixo dele, a dica "Arraste para o
   lado" e o contador (01 / 03). */

const dois = (n: number) => String(n).padStart(2, "0");

export function GuiaCarrossel({
  trilho,
  total,
  visivel,
  dica,
  className = "",
  classeContador = "",
}: {
  trilho: React.RefObject<HTMLSpanElement | null>;
  total: number;
  visivel: number;
  dica: string;
  /** margem e em que telas aparece (ex.: "mt-5 lg:hidden") */
  className?: string;
  /** em que telas o contador some (ex.: "md:hidden") */
  classeContador?: string;
}) {
  return (
    <div aria-hidden className={className}>
      <span
        ref={trilho}
        className="relative block h-[2px] overflow-hidden rounded-full bg-line"
        style={{ "--n": total } as React.CSSProperties}
      >
        <span className="galeria-polegar absolute inset-y-0 left-0 rounded-full bg-ink" />
      </span>
      <div className="mt-3 flex items-center justify-between gap-4 text-[0.8rem] text-mute">
        <span className="inline-flex items-center gap-1.5">
          {dica}
          <ArrowRight className="size-3.5" />
        </span>
        <span className={`tabular-nums ${classeContador}`}>
          <span className="font-serif text-[1rem] text-ink italic">{dois(visivel + 1)}</span> / {dois(total)}
        </span>
      </div>
    </div>
  );
}
