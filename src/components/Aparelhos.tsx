type Imagem = { src: string; srcSet: string };

export function Aparelhos({
  computador,
  celular,
  tamanhos = "(min-width: 1024px) 290px, 220px",
  tamanhosCelular = "(min-width: 1024px) 78px, 56px",
}: {
  computador: Imagem;
  /** print da primeira tela no celular; sem ele, aparece só o notebook */
  celular?: Imagem | null;
  /** atributo sizes das imagens (largura da tela de cada aparelho) */
  tamanhos?: string;
  tamanhosCelular?: string;
}) {
  return (
    <span aria-hidden className="aparelhos">
      <span className="aparelhos-cena" data-celular={celular ? "" : undefined}>
        <span className="note">
          <span className="note-tela">
            <img
              src={computador.src}
              srcSet={computador.srcSet}
              sizes={tamanhos}
              alt=""
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </span>
          <span className="note-base" />
        </span>
        {celular && (
          <span className="cel">
            <span className="cel-corpo">
              <img
                src={celular.src}
                srcSet={celular.srcSet}
                sizes={tamanhosCelular}
                alt=""
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </span>
          </span>
        )}
      </span>
    </span>
  );
}
