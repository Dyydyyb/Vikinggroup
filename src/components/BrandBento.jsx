import { useMemo, useRef, useState, useEffect, useCallback } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { DIVISION_BENTO } from '../data/brandAssets';

export default function BrandBento({ products, onSelectDivision }) {
  const sliderRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const countsByBrand = useMemo(() => {
    const map = {};
    for (const p of products) {
      map[p.brand] = (map[p.brand] || 0) + 1;
    }
    return map;
  }, [products]);

  const getCountLabel = (brand) => {
    const n = countsByBrand[brand] || 0;
    if (brand === 'Astilleros Viking') return 'Fabricación propia';
    if (brand === 'Ecooter') return 'Línea E5';
    if (brand === 'Kayaks') return 'Envío 48 hs';
    return `${n} modelos`;
  };

  const scrollToSlide = useCallback((idx) => {
    const el = sliderRef.current;
    if (!el) return;
    const cards = el.querySelectorAll('[data-bento-card]');
    const target = cards[idx];
    if (!target) return;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';
    el.scrollTo({
      left: target.offsetLeft - el.offsetLeft,
      behavior,
    });
    setActiveSlide(idx);
  }, []);

  // Fast horizontal auto-slide on mobile/tablet (< 1024px) with automatic pause on user interaction
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timer = setInterval(() => {
      if (isPaused || window.innerWidth >= 1024) return;
      setActiveSlide((prev) => {
        const next = (prev + 1) % DIVISION_BENTO.length;
        const el = sliderRef.current;
        const cards = el?.querySelectorAll('[data-bento-card]');
        const target = cards?.[next];
        if (el && target) {
          el.scrollTo({
            left: target.offsetLeft - el.offsetLeft,
            behavior: 'smooth',
          });
        }
        return next;
      });
    }, 2600);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handleManualScroll = useCallback(() => {
    const el = sliderRef.current;
    if (!el || window.innerWidth >= 1024) return;
    const cards = el.querySelectorAll('[data-bento-card]');
    const scrollCenter = el.scrollLeft + el.clientWidth * 0.35;
    let closest = 0;
    let minDiff = Infinity;
    cards.forEach((card, idx) => {
      const diff = Math.abs(card.offsetLeft - el.offsetLeft - scrollCenter + card.clientWidth * 0.35);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    setActiveSlide(closest);
  }, []);

  return (
    <section
      id="divisiones"
      className="py-12 sm:py-16 lg:py-24 bg-technical-white scroll-mt-20 lg:scroll-mt-32"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-hairline">
          <div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.015em] text-carbon leading-[0.98] text-balance">
              Seis Divisiones de Ingeniería, Una Sola Plataforma
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-spec max-w-2xl leading-relaxed text-pretty">
              Seleccioná una unidad de negocio para filtrar el catálogo oficial con especificaciones técnicas reales, fichas PDF descargables y cotización directa.
            </p>
          </div>
          <div className="flex items-center justify-between gap-3">
            <div className="text-xs sm:text-sm font-semibold text-navy tabular-nums shrink-0">
              {DIVISION_BENTO.length} Divisiones · {products.length} Modelos Oficiales
            </div>
            {/* Mobile quick slider controls */}
            <div className="flex lg:hidden items-center gap-1.5">
              <button
                type="button"
                aria-label="División anterior"
                onClick={() => {
                  setIsPaused(true);
                  scrollToSlide((activeSlide - 1 + DIVISION_BENTO.length) % DIVISION_BENTO.length);
                }}
                className="w-9 h-9 rounded-lg border border-hairline bg-studio-white text-carbon inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Siguiente división"
                onClick={() => {
                  setIsPaused(true);
                  scrollToSlide((activeSlide + 1) % DIVISION_BENTO.length);
                }}
                className="w-9 h-9 rounded-lg border border-hairline bg-studio-white text-carbon inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Horizontal Slider (< lg) + Desktop Asymmetric Bento Grid (lg+) */}
        <div
          ref={sliderRef}
          onScroll={handleManualScroll}
          onTouchStart={() => setIsPaused(true)}
          onPointerDown={() => setIsPaused(true)}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mt-6 sm:mt-8 flex lg:grid lg:grid-cols-12 gap-4 lg:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pb-2 lg:pb-0 no-scrollbar"
        >
          {DIVISION_BENTO.map((div) => (
            <button
              key={div.id}
              data-bento-card
              type="button"
              onClick={() => onSelectDivision(div.brand)}
              className={`bento-tile group relative overflow-hidden rounded-2xl bg-carbon text-left flex flex-col justify-between p-5 sm:p-7 cursor-pointer border border-carbon/15 shadow-sm hover:shadow-xl transition-shadow duration-300 shrink-0 w-[82vw] sm:w-[58vw] lg:w-auto snap-start min-h-[250px] sm:min-h-[280px] lg:min-h-0 ${div.spanClass}`}
            >
              <img
                src={div.image}
                alt={div.title}
                width="960"
                height="600"
                loading="lazy"
                decoding="async"
                className="bento-img absolute inset-0 w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,15,20,0.62) 0%, rgba(11,15,20,0.48) 38%, rgba(11,15,20,0.95) 100%)',
                }}
              />

              {/* Top Row: Official Brand Logo + Dynamic Count Badge */}
              <div className="relative z-10 flex items-start justify-between gap-3">
                {div.logo ? (
                  <img
                    src={div.logo}
                    alt={div.brand}
                    width="140"
                    height="28"
                    loading="lazy"
                    decoding="async"
                    className="h-6 sm:h-7 max-w-[140px] sm:max-w-[155px] object-contain object-left"
                  />
                ) : (
                  <span className="font-display text-lg font-bold uppercase tracking-wider text-studio-white">
                    {div.brand}
                  </span>
                )}
                <span className="px-2.5 sm:px-3 py-1 rounded-full bg-carbon/90 border border-studio-white/20 text-xs font-semibold uppercase tracking-wider text-studio-white tabular-nums shrink-0">
                  {getCountLabel(div.brand)}
                </span>
              </div>

              {/* Bottom Copy & Action */}
              <div className="relative z-10 mt-10 sm:mt-12">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-signal">
                  {div.subtitle}
                </p>
                <div className="mt-1 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-studio-white leading-none">
                      {div.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-200 max-w-lg leading-relaxed line-clamp-2 text-pretty">
                      {div.description}
                    </p>
                  </div>
                  <span className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-studio-white/10 group-hover:bg-cta-amber border border-studio-white/25 group-hover:border-cta-amber text-studio-white flex items-center justify-center transition-colors duration-300">
                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Mobile slider indicator dots */}
        <div className="mt-3 flex lg:hidden items-center justify-center gap-1.5">
          {DIVISION_BENTO.map((div, idx) => (
            <button
              key={div.id}
              type="button"
              aria-label={`Ver división ${div.title}`}
              onClick={() => {
                setIsPaused(true);
                scrollToSlide(idx);
              }}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                activeSlide === idx ? 'w-6 bg-navy' : 'w-2 bg-slate-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
