import { useState } from 'react';
import { ASSETS } from '../config/links';

export function PromoBannerSection() {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return null;
  }

  return (
    <section
      aria-label="Imagen promocional de Animax Latinoamérica"
      className="border-b border-white/10 bg-[#07090E] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0E131D]">
          <img
            src={ASSETS.promoBanner}
            alt="Animax Latinoamérica: canales 24/7, anime en español, películas y series, doramas latinos, radios de anime, noticias y videojuegos"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
