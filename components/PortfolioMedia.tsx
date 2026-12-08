"use client";
import { useEffect, useRef, useState } from "react";
import { heroPhotos, servicePhotos } from "./portfolio-data";

type Photo = { src: string; caption: string };

export function HeroPhotos({ isActive }: { isActive: boolean }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update(); query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!isActive || paused || reduced) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !ref.current?.matches(":hover,:focus-within")) {
        setIndex((value) => (value + 1) % heroPhotos.length);
      }
    }, 2000);
    return () => window.clearInterval(timer);
  }, [isActive, paused, reduced]);
  const photo = heroPhotos[index];
  return (
    <div ref={ref} id="arka-carousel" role="region" aria-label="Fotos de servicios"
      className="relative z-10 mx-auto mb-6 w-[calc(100%-2rem)] max-w-[70rem] overflow-hidden rounded-xl border border-gold/30 bg-navy lg:absolute lg:top-1/2 lg:right-[5%] lg:mx-0 lg:mb-0 lg:w-[30%] lg:-translate-y-1/2">
      <figure>
        <img className="arka-v3-img" src={photo.src} alt={photo.caption} decoding="async" fetchPriority={index === 0 ? "high" : undefined} />
        <figcaption>{photo.caption}</figcaption>
      </figure>
      {!reduced && <button id="arka-v3-motion" type="button" onClick={() => setPaused(!paused)}
        aria-label={paused ? "Reanudar rotación de fotos" : "Pausar rotación de fotos"}>{paused ? "▶" : "Ⅱ"}</button>}
    </div>
  );
}

function Gallery({ items, title }: { items: Photo[]; title: string }) {
  const [index, update] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const dots = useRef<Array<HTMLButtonElement | null>>([]);
  function next(by: number) { return (index + items.length + by) % items.length; }
  const current = items[index];
  return <div className="arka-v3-gallery" role="region" aria-label={title}
    onKeyDown={(event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const n = next(event.key === "ArrowRight" ? 1 : -1);
      update(n); dots.current[n]?.focus();
    }}
    onTouchStart={(event) => { if (event.touches.length === 1) touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
    onTouchEnd={(event) => {
      const from = touch.current;touch.current = null;
      const to = event.changedTouches[0];
      if (!from || !to) return;
      const dx = to.clientX - from.x, dy = to.clientY - from.y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.35) update(next(dx < 0 ? 1 : -1));
    }}>
    <figure>
      <img className="arka-v3-img" src={current.src} alt={current.caption} loading="lazy" decoding="async" />
      <figcaption>{current.caption}</figcaption>
    </figure>
    <div className="arka-v3-dots" aria-label="Elegir una foto">
      {items.map((photo, i) => <button key={i} type="button" aria-label={`Mostrar foto: ${photo.caption}`}
        ref={(button) => { dots.current[i] = button; }} aria-pressed={index === i} onClick={() => update(i)} />)}
    </div>
  </div>;
}

export function RegularizationPhotos() {
  return <div className="mt-4 max-w-xl"><Gallery {...servicePhotos[0]} /></div>;
}

const descriptions = [
  "Cambios de tablero, recableado, protecciones, puntos eléctricos e iluminación.",
  "Pisos, tabiquería, cielos y terminaciones en viviendas y oficinas.",
  "Preparación, resanes y pintura interior.",
  "Instalación de paneles ranurados en espacios comunes de edificios.",
  "Estructuras y cierres para patios y terrazas."
];

export function ProjectsGallery() {
  return <div className="arka-section">
    <h3 className="arka-heading">Más trabajos y servicios</h3>
    <div className="arka-work-grid">
      {servicePhotos.slice(1).map((group, i) => <article key={group.title}>
        <Gallery {...group} />
        <div><h4>{group.title}</h4><p>{descriptions[i]}</p></div>
      </article>)}
    </div>
  </div>;
}

export function CustomerReviews() {
  const url = process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL;
  if (!url || !/^https:\/\/(?:g\.page|search\.google\.com|maps\.app\.goo\.gl)\//.test(url)) return null;
  return <div className="arka-section arka-reviews">
    <h3 className="arka-heading">Reseñas de clientes</h3>
    <p>¿Ya trabajamos contigo? Cuéntanos cómo fue tu experiencia con Arkanova.</p>
    <a className="arka-review-cta inline-block" href={url} target="_blank" rel="noopener noreferrer">Dejar una reseña</a>
  </div>;
}
