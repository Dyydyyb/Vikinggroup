import { FileDown, Scale, Check } from 'lucide-react';
import { buildProductWhatsAppUrl } from '../data/brandAssets';
import { WhatsAppIcon } from './Icons';

export default function ProductCard({
  product,
  onOpenDetail,
  isCompared,
  compareFull,
  onToggleCompare,
}) {
  const waUrl = buildProductWhatsAppUrl(product);
  const isStudio = product.imageFit === 'contain';
  const imgSrc = product.cardImage || product.image;

  return (
    <article className="viking-card group rounded-2xl bg-studio-white border border-hairline hover:border-navy/50 transition-[border-color,box-shadow] duration-300 flex flex-col overflow-hidden shadow-[0_1px_2px_rgba(11,15,20,0.04)] hover:shadow-[0_14px_32px_rgba(11,15,20,0.10)]">
      {/* Single Clickable Media + Title Trigger */}
      <button
        type="button"
        onClick={() => onOpenDetail(product)}
        className="text-left flex flex-col w-full cursor-pointer group/trigger"
      >
        <div
          className={`relative aspect-[4/3] w-full overflow-hidden ${
            isStudio ? 'bg-studio-white' : 'bg-carbon'
          }`}
        >
          <img
            src={imgSrc}
            alt={`${product.brand} ${product.name}`}
            width="400"
            height="300"
            loading="lazy"
            decoding="async"
            className={`viking-card-media w-full h-full ${
              isStudio ? 'object-contain p-3 sm:p-6' : 'object-cover'
            }`}
          />

          {/* Top Resting Badges */}
          <div className="viking-card-badges absolute top-2 left-2 right-2 sm:top-3 sm:left-3 sm:right-3 z-10 flex items-center justify-between gap-1.5 pointer-events-none">
            <span className="px-2 py-0.5 sm:px-2.5 rounded-md bg-carbon/92 text-studio-white text-xs font-bold uppercase tracking-wider truncate">
              {product.brand}
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-md bg-studio-white/95 border border-hairline text-navy text-xs font-semibold uppercase tracking-wider truncate max-w-[175px]">
              {product.category}
            </span>
          </div>

          {/* Minimalist Hover Scrim (pointer:fine only) */}
          <div
            aria-hidden="true"
            className="viking-card-scrim absolute inset-0 z-20 flex flex-col justify-end p-4"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,15,20,0.22) 0%, rgba(15,41,74,0.88) 52%, rgba(11,15,20,0.96) 100%)',
            }}
          >
            <div className="viking-card-reveal">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-signal truncate">
                {product.brand} · {product.subcategory}
              </p>
              <p className="mt-1.5 text-xs text-slate-100 leading-relaxed line-clamp-3 text-pretty">
                {product.summary}
              </p>
              <span className="mt-3 inline-block text-xs font-bold uppercase tracking-wider text-studio-white underline underline-offset-4">
                Abrir ficha técnica completa →
              </span>
            </div>
          </div>
        </div>

        {/* Always-Visible Scannable Title & Specs */}
        <div className="px-3 pt-3 pb-2.5 sm:px-4 sm:pt-4 sm:pb-3 border-t border-hairline/70 bg-studio-white w-full">
          <div className="flex items-start justify-between gap-1.5 sm:gap-2">
            <h3 className="font-display text-base sm:text-xl font-extrabold uppercase tracking-tight text-carbon group-hover/trigger:text-navy leading-tight transition-colors text-balance line-clamp-2">
              {product.name}
            </h3>
            {product.pdfUrl && (
              <span className="shrink-0 px-1.5 sm:px-2 py-0.5 rounded-md bg-navy text-studio-white text-xs font-bold uppercase tracking-wider">
                PDF
              </span>
            )}
          </div>

          <p className="mt-1 text-xs text-slate-spec truncate">{product.subcategory}</p>

          {product.highlights?.length > 0 && (
            <div className="mt-2 sm:mt-3 flex flex-wrap gap-1 sm:gap-1.5">
              {product.highlights.slice(0, 3).map((hl, idx) => (
                <span
                  key={hl}
                  className={`px-1.5 sm:px-2 py-0.5 rounded-md bg-technical-white border border-hairline text-xs font-medium text-slate-spec tabular-nums truncate max-w-full ${
                    idx >= 2 ? 'hidden sm:inline-flex' : ''
                  }`}
                >
                  {hl}
                </span>
              ))}
            </div>
          )}

          <p className="mt-2.5 text-xs text-slate-spec line-clamp-2 hidden sm:block lg:hidden leading-relaxed text-pretty">
            {product.summary}
          </p>
        </div>
      </button>

      {/* Single Unified Action Footer (fits cleanly in 2-col mobile & desktop) */}
      <div className="mt-auto px-2.5 py-2.5 sm:px-4 sm:py-3 border-t border-hairline bg-technical-white/70 flex items-center justify-between gap-1.5 sm:gap-2">
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            aria-pressed={isCompared}
            disabled={!isCompared && compareFull}
            onClick={() => onToggleCompare(product)}
            aria-label={
              isCompared
                ? `Quitar ${product.name} del comparador`
                : `Agregar ${product.name} al comparador`
            }
            className={`min-h-[40px] sm:min-h-[36px] rounded-lg inline-flex items-center justify-center gap-1.5 px-2.5 text-xs font-semibold border transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
              isCompared
                ? 'bg-navy border-navy text-studio-white'
                : 'bg-studio-white border-hairline text-carbon hover:border-navy hover:text-navy'
            }`}
          >
            {isCompared ? (
              <Check className="w-3.5 h-3.5 text-amber-signal" aria-hidden="true" />
            ) : (
              <Scale className="w-3.5 h-3.5 text-navy" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isCompared ? 'En lista' : 'Comparar'}</span>
          </button>

          {product.pdfUrl && (
            <a
              href={product.pdfUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Descargar brochure PDF oficial de ${product.name}`}
              className="hidden sm:inline-flex min-h-[36px] rounded-lg items-center gap-1 px-2.5 bg-studio-white hover:bg-navy hover:text-studio-white border border-hairline text-navy text-xs font-semibold transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PDF</span>
            </a>
          )}
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noreferrer"
          className="min-h-[40px] sm:min-h-[36px] rounded-lg flex-1 sm:flex-initial inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 bg-cta-amber hover:bg-cta-amber-hover text-studio-white text-xs font-bold uppercase tracking-wider transition-colors"
        >
          <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
          <span>Cotizar</span>
        </a>
      </div>
    </article>
  );
}
