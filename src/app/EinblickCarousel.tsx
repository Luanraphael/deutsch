import Image from "next/image";

type Slide = { src: string; alt: string; w: number; h: number };

/** Segundos que cada página leva para atravessar meia largura (velocidade lenta). */
const SECONDS_PER_SLIDE = 6;

/**
 * Carrossel de rolagem infinita contínua (estilo marquee do Elementor):
 * 2 páginas visíveis por vez, as 5 passando em loop sem parar e sem cortes.
 */
export default function EinblickCarousel({ slides }: { slides: Slide[] }) {
  // A trilha tem as páginas duas vezes; ao andar metade dela, o loop recomeça sem emenda visível.
  const track = [...slides, ...slides];

  return (
    <div className="einblick-marquee w-full overflow-hidden py-4">
      <div
        className="einblick-track flex w-max"
        style={{ animationDuration: `${slides.length * SECONDS_PER_SLIDE}s` }}
      >
        {track.map((s, i) => (
          <div key={i} className="einblick-slide shrink-0 px-1.5 sm:px-3" aria-hidden={i >= slides.length}>
            <Image
              src={s.src}
              alt={i < slides.length ? s.alt : ""}
              width={s.w}
              height={s.h}
              sizes="(max-width: 1100px) 50vw, 550px"
              className="block h-auto w-full shadow-[0_8px_22px_rgba(0,0,0,0.22)]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
