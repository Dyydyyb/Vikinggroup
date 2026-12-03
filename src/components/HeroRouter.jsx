import { useState, useEffect, useMemo } from 'react';
import {
  Search,
  ArrowUpRight,
  ArrowRight,
  X,
  SlidersHorizontal,
  Sparkles,
  Pause,
  Play,
  FileDown,
  ChevronUp,
} from 'lucide-react';
import { HERO_SLIDES, buildProductWhatsAppUrl, buildWhatsAppUrl } from '../data/brandAssets';
import { QUICK_INTENTS, INSTAGRAM_ACCOUNTS } from '../data/instagramAccounts';
import { InstagramIcon, WhatsAppIcon } from './Icons';

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function HeroRouter({
  products,
  searchQuery,
  routedResult,
  onSearchChange,
  onSelectProduct,
  onJumpToCatalog,
  onJumpToEcosystem,
  searchInputRef,
}) {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [isAutoPaused, setIsAutoPaused] = useState(() => prefersReducedMotion());
  const [panelCollapsed, setPanelCollapsed] = useState(false);

  // Re-open live results panel whenever the user edits the query
  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      setPanelCollapsed(false);
    }
  }, [searchQuery]);

  // Respect prefers-reduced-motion + explicit Pause/Play control
  useEffect(() => {
    if (isAutoPaused || searchQuery.trim().length > 0 || prefersReducedMotion()) return;
    const timer = setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isAutoPaused, searchQuery]);

  // Dynamic division counts derived directly from catalogIndex
  const slideStats = useMemo(() => {
    const counts = {};
    for (const p of products) {
      counts[p.brand] = (counts[p.brand] || 0) + 1;
    }
    return {
      polaris: `${counts.Polaris || 0} Polaris`,
      astillero: 'Astillero Propio',
      mercury: `${counts.Mercury || 0} Mercury`,
      generac: `${counts.Generac || 0} Generac`,
    };
  }, [products]);

  const activeSlide = HERO_SLIDES[activeSlideIdx];
  const activeStat = slideStats[activeSlide.id] || '';
  const hasQuery = searchQuery.trim().length > 0;
  const showPanel = hasQuery && !panelCollapsed;
  const topProducts = (routedResult?.products || []).slice(0, 4);
  const totalMatches = routedResult?.products?.length || 0;
  const topAccounts = (routedResult?.matchedAccounts || []).slice(0, 3);

  const handleIntentClick = (intentQuery) => {
    onSearchChange(intentQuery);
    setIsAutoPaused(true);
    setPanelCollapsed(false);
    searchInputRef?.current?.focus();
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onJumpToCatalog('Todos', searchQuery);
  };

  return (
    <section
      id="inicio"
      className="surface-dark relative bg-carbon text-studio-white overflow-hidden scroll-mt-20 lg:scroll-mt-32"
    >
      {/* Full-Bleed Editorial Background Stack */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.label}
            width="1280"
            height="720"
            loading={idx === 0 ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={idx === 0 ? 'high' : 'auto'}
            className={`hero-slide-img absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
              idx === activeSlideIdx ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(11,15,20,0.95) 0%, rgba(11,15,20,0.84) 50%, rgba(15,41,74,0.52) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,15,20,0.35) 0%, rgba(11,15,20,0.16) 45%, rgba(11,15,20,0.96) 100%)',
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-10 sm:pt-12 lg:pt-14 lg:pb-12">
        <div className="max-w-4xl">
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold uppercase tracking-[-0.015em] leading-[0.95] text-studio-white text-balance">
            {activeSlide.headline}
          </h1>

          <p className="mt-4 text-sm sm:text-lg text-slate-200 max-w-2xl leading-relaxed text-pretty">
            {activeSlide.subcopy}
          </p>

          {/* Direct Action Row */}
          <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={() => onJumpToCatalog(activeSlide.brandFilter)}
              className="w-full sm:w-auto min-h-[44px] rounded-xl inline-flex items-center justify-center gap-2 bg-cta-amber hover:bg-cta-amber-hover text-studio-white px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span>Explorar {activeStat}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onJumpToEcosystem('')}
              className="w-full sm:w-auto min-h-[44px] rounded-xl inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-hover border border-studio-white/20 text-studio-white px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <InstagramIcon className="w-4 h-4 text-amber-signal" />
              <span>Ver las {INSTAGRAM_ACCOUNTS.length} Cuentas Oficiales</span>
            </button>
          </div>
        </div>

        {/* STAR FEATURE: SMART SEARCH & 7-INSTAGRAM INTENT ROUTER */}
        <div className="mt-8 lg:mt-10 rounded-2xl overflow-hidden bg-carbon-elevated border border-studio-white/15 shadow-2xl">
          <div className="px-4 sm:px-6 py-3.5 border-b border-studio-white/10 flex flex-wrap items-center justify-between gap-2 bg-navy/80">
            <div className="flex items-center gap-2.5">
              <SlidersHorizontal className="w-4 h-4 text-amber-signal shrink-0" aria-hidden="true" />
              <span className="font-display text-base sm:text-lg font-bold uppercase tracking-wider text-studio-white">
                Buscador &amp; Enrutador Inteligente Viking
              </span>
            </div>
            <span className="text-xs text-slate-200 tabular-nums">
              {products.length} modelos oficiales · {INSTAGRAM_ACCOUNTS.length} canales de Instagram
            </span>
          </div>

          <div className="p-4 sm:p-6">
            {/* Accessible Form so pressing Enter immediately submits */}
            <form
              role="search"
              aria-label="Buscador inteligente de modelos y cuentas oficiales"
              onSubmit={handleSearchSubmit}
              className="relative flex items-center rounded-xl overflow-hidden bg-studio-white text-carbon focus-within:ring-2 focus-within:ring-amber-signal focus-within:ring-offset-1 focus-within:ring-offset-carbon-elevated"
            >
              <Search className="w-5 h-5 text-navy ml-3.5 sm:ml-4 shrink-0" aria-hidden="true" />
              <input
                ref={searchInputRef}
                id="hero-intent-search"
                name="hero-intent-search"
                type="text"
                value={searchQuery}
                onFocus={() => setIsAutoPaused(true)}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder='Buscá modelo, potencia o rubro: ej. "Polaris RZR", "Mercury 4T", "729 kVA", "semirrígido"...'
                aria-label="Buscar productos y cuenta oficial de Instagram por intención"
                className="w-full min-h-[48px] py-3.5 pl-3 pr-2 text-sm sm:text-base bg-transparent text-carbon placeholder:text-slate-spec focus:outline-none focus-visible:outline-none"
              />
              {hasQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpiar búsqueda"
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-slate-spec hover:text-carbon transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="submit"
                className="shrink-0 min-h-[48px] px-4 sm:px-6 bg-navy hover:bg-navy-hover text-studio-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Buscar
              </button>
            </form>

            {/* Quick-Intent Selector Chips — horizontal rail on mobile with fade cue */}
            <div className="mt-3.5 flex items-center gap-2 overflow-x-auto lg:flex-wrap lg:overflow-visible scroll-rail-fade pb-1 lg:pb-0">
              <span className="text-xs font-medium text-slate-300 shrink-0 mr-1">
                Búsquedas rápidas:
              </span>
              {QUICK_INTENTS.map((intent) => {
                const isSelected =
                  searchQuery.trim().toLowerCase() === intent.query.toLowerCase();
                return (
                  <button
                    key={intent.label}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleIntentClick(intent.query)}
                    className={`shrink-0 min-h-[44px] sm:min-h-[36px] rounded-lg px-3.5 py-2 sm:py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-cta-amber border-cta-amber text-studio-white'
                        : 'bg-studio-white/5 border-studio-white/15 text-slate-100 hover:border-amber-signal hover:text-studio-white'
                    }`}
                  >
                    {intent.label}
                  </button>
                );
              })}
              {hasQuery && panelCollapsed && (
                <button
                  type="button"
                  onClick={() => setPanelCollapsed(false)}
                  className="shrink-0 min-h-[44px] sm:min-h-[36px] px-3 text-xs font-semibold text-amber-signal hover:text-studio-white underline underline-offset-4 cursor-pointer"
                >
                  Mostrar resultados ({totalMatches})
                </button>
              )}
            </div>

            {/* Live Dual Split Results: Catalog Models + Routed Official Instagram Accounts */}
            {showPanel && (
              <div
                aria-live="polite"
                aria-atomic="false"
                className="mt-5 pt-5 border-t border-studio-white/12 animate-panel-in"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <p className="text-xs text-slate-200 tabular-nums">
                    Resultados en vivo para <strong className="text-studio-white">“{searchQuery}”</strong>:{' '}
                    <strong className="text-amber-signal">{totalMatches}</strong>{' '}
                    {totalMatches === 1 ? 'modelo' : 'modelos'} y{' '}
                    <strong className="text-studio-white">{topAccounts.length}</strong>{' '}
                    {topAccounts.length === 1 ? 'canal oficial' : 'canales oficiales'} en Instagram.
                  </p>
                  <button
                    type="button"
                    onClick={() => setPanelCollapsed(true)}
                    className="min-h-[44px] sm:min-h-[32px] inline-flex items-center gap-1 px-2 text-xs font-medium text-slate-300 hover:text-studio-white cursor-pointer shrink-0"
                  >
                    <span>Ocultar</span>
                    <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left Column: Matching Real Catalog Models */}
                  <div className="lg:col-span-7">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h2 className="font-display text-lg font-bold uppercase tracking-wider text-studio-white">
                        Catálogo ({totalMatches})
                      </h2>
                      {totalMatches > 0 && (
                        <button
                          type="button"
                          onClick={() => onJumpToCatalog('Todos', searchQuery)}
                          className="min-h-[44px] sm:min-h-[32px] text-xs font-semibold text-amber-signal hover:text-studio-white inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>
                            {totalMatches === 1
                              ? 'Ver el modelo en catálogo'
                              : `Ver todos los ${totalMatches} modelos`}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>

                    {topProducts.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {topProducts.map((product) => (
                          <div
                            key={product.id}
                            className="group rounded-xl overflow-hidden bg-carbon border border-studio-white/12 hover:border-amber-signal/70 transition-colors flex flex-col justify-between"
                          >
                            <button
                              type="button"
                              onClick={() => onSelectProduct(product)}
                              className="flex items-center gap-3.5 p-3 text-left w-full cursor-pointer"
                            >
                              <div
                                className={`w-20 h-16 rounded-lg shrink-0 overflow-hidden flex items-center justify-center ${
                                  product.imageFit === 'contain'
                                    ? 'bg-studio-white p-1.5'
                                    : 'bg-carbon-media'
                                }`}
                              >
                                <img
                                  src={product.cardImage || product.image}
                                  alt={`${product.brand} ${product.name}`}
                                  width="80"
                                  height="64"
                                  loading="lazy"
                                  decoding="async"
                                  className={`w-full h-full ${
                                    product.imageFit === 'contain'
                                      ? 'object-contain'
                                      : 'object-cover'
                                  }`}
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <span className="text-xs font-semibold uppercase tracking-wider text-amber-signal block truncate">
                                  {product.brand} · {product.category}
                                </span>
                                <p className="font-display text-lg font-bold uppercase text-studio-white leading-tight truncate mt-0.5">
                                  {product.name}
                                </p>
                                {product.highlights?.length > 0 && (
                                  <p className="text-xs text-slate-300 truncate mt-1 tabular-nums">
                                    {product.highlights.slice(0, 2).join(' · ')}
                                  </p>
                                )}
                              </div>
                            </button>

                            <div className="px-3 py-2 border-t border-studio-white/10 flex items-center justify-between gap-2 bg-studio-white/[0.02]">
                              <div className="flex items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() => onSelectProduct(product)}
                                  className="min-h-[44px] sm:min-h-[32px] inline-flex items-center text-xs font-medium text-slate-200 hover:text-studio-white cursor-pointer"
                                >
                                  Ficha
                                </button>
                                {product.pdfUrl && (
                                  <a
                                    href={product.pdfUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`Descargar PDF oficial de ${product.name}`}
                                    className="min-h-[44px] sm:min-h-[32px] inline-flex items-center gap-1 text-xs font-semibold text-amber-signal hover:text-studio-white"
                                  >
                                    <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>PDF</span>
                                  </a>
                                )}
                              </div>
                              <a
                                href={buildProductWhatsAppUrl(product)}
                                target="_blank"
                                rel="noreferrer"
                                className="min-h-[44px] sm:min-h-[32px] rounded-lg inline-flex items-center gap-1.5 px-3 bg-cta-amber hover:bg-cta-amber-hover text-studio-white text-xs font-bold uppercase tracking-wider transition-colors"
                              >
                                <WhatsAppIcon className="w-3.5 h-3.5" />
                                <span>Cotizar</span>
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-5 bg-carbon border border-studio-white/12 space-y-3">
                        <p className="text-sm text-slate-200 text-pretty">
                          No encontramos un modelo exacto para “{searchQuery}”. Podés consultarlo directo con un asesor oficial por WhatsApp o revisar el canal recomendado en Instagram.
                        </p>
                        <a
                          href={buildWhatsAppUrl(
                            `Hola Viking Group Argentina, busqué "${searchQuery}" en la web y quiero recibir asesoramiento comercial.`
                          )}
                          target="_blank"
                          rel="noreferrer"
                          className="min-h-[44px] inline-flex items-center gap-2 px-4 bg-cta-amber hover:bg-cta-amber-hover text-studio-white text-xs font-bold uppercase tracking-wider transition-colors"
                        >
                          <WhatsAppIcon className="w-4 h-4" />
                          <span>Consultar “{searchQuery}” por WhatsApp</span>
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Routed Official Instagram Business Units */}
                  <div className="lg:col-span-5">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h2 className="font-display text-lg font-bold uppercase tracking-wider text-studio-white inline-flex items-center gap-2">
                        <InstagramIcon className="w-4 h-4 text-amber-signal" />
                        <span>Canal Oficial en Instagram</span>
                      </h2>
                      <button
                        type="button"
                        onClick={() => onJumpToEcosystem(searchQuery)}
                        className="min-h-[44px] sm:min-h-[32px] text-xs text-slate-200 hover:text-studio-white underline underline-offset-4 cursor-pointer"
                      >
                        Ver las {INSTAGRAM_ACCOUNTS.length}
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {topAccounts.map((acc, index) => (
                        <div
                          key={acc.id}
                          className={`p-3.5 rounded-xl border transition-colors ${
                            index === 0
                              ? 'bg-navy border-amber-signal'
                              : 'bg-carbon border-studio-white/12 hover:border-studio-white/30'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-display text-lg font-bold tracking-wide text-studio-white">
                                  {acc.handle}
                                </span>
                                {index === 0 && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-bold uppercase tracking-wider bg-cta-amber text-studio-white">
                                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                                    Canal Directo
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-200 mt-0.5">
                                {acc.unitLabel} ·{' '}
                                <span className="tabular-nums text-slate-300">
                                  {acc.posts} pub. · {acc.followers} seg.
                                </span>
                              </p>
                            </div>

                            <a
                              href={acc.url}
                              target="_blank"
                              rel="noreferrer"
                              className="shrink-0 min-h-[44px] sm:min-h-[36px] rounded-lg inline-flex items-center gap-1.5 px-3.5 bg-studio-white text-carbon hover:bg-cta-amber hover:text-studio-white text-xs font-bold uppercase tracking-wider transition-colors"
                            >
                              <span>Abrir IG</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </div>
                          <p className="mt-2 text-xs text-slate-200 leading-relaxed line-clamp-2 text-pretty">
                            {acc.focus}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Division Switcher Strip + Explicit Pause/Play Accessibility Control */}
        <div className="mt-6 space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Seleccionar división destacada
            </span>
            <button
              type="button"
              onClick={() => setIsAutoPaused((v) => !v)}
              aria-pressed={isAutoPaused}
              className="min-h-[44px] sm:min-h-[32px] rounded-lg shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3 text-xs font-semibold text-slate-200 hover:text-studio-white border border-studio-white/15 hover:border-studio-white/35 bg-carbon/70 cursor-pointer"
            >
              {isAutoPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 text-amber-signal" aria-hidden="true" />
                  <span>Reanudar carrusel</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 text-amber-signal" aria-hidden="true" />
                  <span>Pausar carrusel</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-2.5">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === activeSlideIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActiveSlideIdx(idx);
                    setIsAutoPaused(true);
                  }}
                  className={`min-h-[60px] rounded-xl text-left px-3 py-2.5 sm:px-4 sm:py-3 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-navy/95 border-amber-signal text-studio-white'
                      : 'bg-carbon/75 border-studio-white/15 text-slate-200 hover:border-studio-white/35 hover:text-studio-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="font-display text-sm sm:text-lg font-bold uppercase tracking-wider truncate">
                      {slide.label}
                    </span>
                    <span className="text-xs font-semibold tabular-nums text-amber-signal shrink-0">
                      {slideStats[slide.id]}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-200 leading-snug line-clamp-2">{slide.tagline}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
