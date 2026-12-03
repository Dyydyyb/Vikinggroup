import { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DIVISION_BENTO } from '../data/brandAssets';

export default function BrandBento({ products, onSelectDivision }) {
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

  return (
    <section
      id="divisiones"
      className="py-16 lg:py-24 bg-technical-white scroll-mt-20 lg:scroll-mt-32"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-hairline">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.015em] text-carbon leading-[0.98] text-balance">
              Seis Divisiones de Ingeniería, Una Sola Plataforma
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-spec max-w-2xl leading-relaxed text-pretty">
              Seleccioná una unidad de negocio para filtrar el catálogo oficial con especificaciones técnicas reales, fichas PDF descargables y cotización directa.
            </p>
          </div>
          <div className="text-xs sm:text-sm font-semibold text-navy tabular-nums shrink-0">
            {DIVISION_BENTO.length} Divisiones · {products.length} Modelos Oficiales
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid (7+5 top, balanced 4+4+4 bottom) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {DIVISION_BENTO.map((div) => (
            <button
              key={div.id}
              type="button"
              onClick={() => onSelectDivision(div.brand)}
              className={`bento-tile group relative overflow-hidden rounded-2xl bg-carbon text-left flex flex-col justify-between p-6 sm:p-7 cursor-pointer border border-carbon/15 shadow-sm hover:shadow-xl transition-shadow duration-300 ${div.spanClass}`}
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
              <div className="relative z-10 flex items-start justify-between gap-4">
                {div.logo ? (
                  <img
                    src={div.logo}
                    alt={div.brand}
                    width="140"
                    height="28"
                    loading="lazy"
                    decoding="async"
                    className="h-6 sm:h-7 max-w-[155px] object-contain object-left"
                  />
                ) : (
                  <span className="font-display text-lg font-bold uppercase tracking-wider text-studio-white">
                    {div.brand}
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-carbon/90 border border-studio-white/20 text-xs font-semibold uppercase tracking-wider text-studio-white tabular-nums shrink-0">
                  {getCountLabel(div.brand)}
                </span>
              </div>

              {/* Bottom Copy & Action */}
              <div className="relative z-10 mt-12">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-signal">
                  {div.subtitle}
                </p>
                <div className="mt-1 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-studio-white leading-none">
                      {div.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-200 max-w-lg leading-relaxed line-clamp-2 text-pretty">
                      {div.description}
                    </p>
                  </div>
                  <span className="shrink-0 w-11 h-11 rounded-xl bg-studio-white/10 group-hover:bg-cta-amber border border-studio-white/25 group-hover:border-cta-amber text-studio-white flex items-center justify-center transition-colors duration-300">
                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
