"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Photo = { src: string; alt: string; label: string };

export default function PhotoGallery({ photos, dark = false }: { photos: Photo[]; dark?: boolean }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const move = (direction: number) => setActive((current) => (current + direction + photos.length) % photos.length);
  useEffect(() => {
    if (lightbox !== null) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % photos.length), 5000);
    return () => window.clearInterval(timer);
  }, [lightbox, photos.length]);

  return (
    <div>
      <div className="relative overflow-hidden">
        <div className="flex transition-transform duration-300 ease-out" style={{ transform: `translateX(-${active * 100}%)` }}>
          {photos.map((photo, index) => (
            <button type="button" key={photo.src} onClick={() => setLightbox(index)} className="relative min-w-full cursor-zoom-in text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a91d28] focus-visible:ring-offset-4">
              <div className="relative h-[360px] sm:h-[500px] lg:h-[570px]"><Image className="object-cover" src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 100vw, 1180px" priority={index === 0} /></div>
              <span className="absolute bottom-0 left-0 bg-white px-5 py-3 font-serif text-base text-[#1d1d1b]">{photo.label}</span>
              <span className="absolute right-4 top-4 bg-black/55 px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-white">Click to enlarge</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={() => move(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-2xl shadow-sm transition hover:bg-white sm:left-5">←</button>
        <button type="button" onClick={() => move(1)} aria-label="Next image" className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-2xl shadow-sm transition hover:bg-white sm:right-5">→</button>
      </div>
      <div className={`mt-4 flex items-center justify-between ${dark ? "text-white/80" : "text-[#595856]"}`}><p className="text-xs">{active + 1} / {photos.length} <span className="ml-2 hidden sm:inline">Swipe or use the arrows to browse</span></p><div className="flex gap-2">{photos.map((photo, index) => <button type="button" key={photo.src} onClick={() => setActive(index)} aria-label={`Show image ${index + 1}`} className={`h-1.5 rounded-full transition-all ${index === active ? "w-8 bg-[#a91d28]" : `w-1.5 ${dark ? "bg-white/45" : "bg-[#c4c0ba]"}`}`} />)}</div></div>
      {lightbox !== null && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-10" role="dialog" aria-modal="true" aria-label={photos[lightbox].label} onClick={() => setLightbox(null)}><button type="button" onClick={() => setLightbox(null)} aria-label="Close enlarged image" className="absolute right-5 top-5 z-10 grid size-11 place-items-center rounded-full bg-white text-2xl text-[#1d1d1b]">×</button><button type="button" onClick={(event) => { event.stopPropagation(); setLightbox((current) => current === null ? null : (current - 1 + photos.length) % photos.length); }} aria-label="Previous enlarged image" className="absolute left-3 z-10 grid size-11 place-items-center rounded-full bg-white text-2xl sm:left-8">←</button><div className="relative h-[75vh] w-full max-w-6xl" onClick={(event) => event.stopPropagation()}><Image className="object-contain" src={photos[lightbox].src} alt={photos[lightbox].alt} fill sizes="100vw" priority /></div><button type="button" onClick={(event) => { event.stopPropagation(); setLightbox((current) => current === null ? null : (current + 1) % photos.length); }} aria-label="Next enlarged image" className="absolute right-3 z-10 grid size-11 place-items-center rounded-full bg-white text-2xl sm:right-8">→</button></div>}
    </div>
  );
}
