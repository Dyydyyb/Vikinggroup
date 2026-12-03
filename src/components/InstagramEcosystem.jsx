import { useMemo, useState } from 'react';
import {
  Search,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  INSTAGRAM_ACCOUNTS,
  IG_STATS,
  ECOSYSTEM_FILTERS,
  QUICK_INTENTS,
  routeUserIntent,
} from '../data/instagramAccounts';
import { InstagramIcon } from './Icons';

export default function InstagramEcosystem({
  products,
  ecosystemQuery,
  sharedSearchQuery,
  sharedRoutedResult,
  onEcosystemQueryChange,
  onFilterCatalogByBrand,
}) {
  const [selectedGroup, setSelectedGroup] = useState('all');

  const routed = useMemo(() => {
    if (ecosystemQuery === sharedSearchQuery && sharedRoutedResult) {
      return sharedRoutedResult;
    }
    return routeUserIntent(ecosystemQuery, products);
  }, [ecosystemQuery, sharedSearchQuery, sharedRoutedResult, products]);

  const hasQuery = ecosystemQuery.trim().length > 0;

  const displayedAccounts = useMemo(() => {
    const base = hasQuery
      ? routed.accounts
      : INSTAGRAM_ACCOUNTS.map((a) => ({ ...a, score: 0, matched: false }));
    if (selectedGroup === 'all') return base;
    return base.filter((acc) => acc.intentGroups.includes(selectedGroup));
  }, [hasQuery, routed.accounts, selectedGroup]);

  const matchedCount = hasQuery
    ? displayedAccounts.filter((a) => a.matched).length
    : displayedAccounts.length;

  return (
    <section
      id="ecosistema-instagram"
      className="surface-dark py-16 lg:py-24 bg-carbon text-studio-white border-t border-studio-white/10 scroll-mt-20 lg:scroll-mt-32"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Direct Authoritative Heading + Dynamically Derived Telemetry */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-studio-white/10">
          <div className="max-w-3xl">
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.015em] text-studio-white leading-[0.98] text-balance">
              Ecosistema Oficial Viking en Instagram
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed text-pretty">
              Unificamos nuestras <strong className="text-studio-white">{IG_STATS.totalAccounts} cuentas oficiales</strong> en un solo directorio inteligente. Filtrá o escribí qué estás buscando para conectar directo con la unidad especialista.
            </p>
          </div>

          <div className="grid grid-cols-3 divide-x divide-studio-white/15 shrink-0 rounded-2xl overflow-hidden border border-studio-white/15 bg-carbon-elevated">
            <div className="px-4 sm:px-5 py-3.5">
              <p className="font-display text-3xl font-extrabold text-studio-white tabular-nums leading-none">
                {IG_STATS.totalAccounts}
              </p>
              <p className="text-xs uppercase tracking-wider text-slate-muted mt-1">
                Cuentas
              </p>
            </div>
            <div className="px-4 sm:px-5 py-3.5">
              <p className="font-display text-3xl font-extrabold text-amber-signal tabular-nums leading-none">
                {IG_STATS.totalPostsFormatted}
              </p>
              <p className="text-xs uppercase tracking-wider text-slate-muted mt-1">
                Publicaciones
              </p>
            </div>
            <div className="px-4 sm:px-5 py-3.5">
              <p className="font-display text-3xl font-extrabold text-studio-white tabular-nums leading-none">
                {IG_STATS.totalFollowersFormatted}
              </p>
              <p className="text-xs uppercase tracking-wider text-slate-muted mt-1">
                Seguidores
              </p>
            </div>
          </div>
        </div>

        {/* Dedicated Intent Router Controls */}
        <div className="mt-8 p-4 sm:p-6 rounded-2xl bg-carbon-elevated border border-studio-white/15">
          <div
            role="search"
            aria-label="Enrutador de las 7 cuentas oficiales de Instagram"
            className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between"
          >
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-amber-signal absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="ecosystem-intent-search"
                name="ecosystem-intent-search"
                type="text"
                value={ecosystemQuery}
                onChange={(e) => {
                  onEcosystemQueryChange(e.target.value);
                  if (selectedGroup !== 'all') setSelectedGroup('all');
                }}
                placeholder='Buscar cuenta por rubro: ej. "semirrígido", "Polaris RZR", "Mercury", "kayak"...'
                aria-label="Enrutar búsqueda hacia las 7 cuentas oficiales de Instagram"
                className="w-full min-h-[44px] rounded-xl bg-carbon border border-studio-white/20 focus:border-amber-signal pl-10 pr-11 py-3 text-sm text-studio-white placeholder:text-slate-muted"
              />
              {hasQuery && (
                <button
                  type="button"
                  onClick={() => onEcosystemQueryChange('')}
                  aria-label="Limpiar búsqueda de ecosistema"
                  className="absolute right-0 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-slate-muted hover:text-studio-white cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 overflow-x-auto lg:flex-wrap lg:overflow-visible scroll-rail-fade pb-1 lg:pb-0">
              {QUICK_INTENTS.slice(0, 4).map((intent) => {
                const active =
                  ecosystemQuery.trim().toLowerCase() === intent.query.toLowerCase();
                return (
                  <button
                    key={intent.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      onEcosystemQueryChange(intent.query);
                      setSelectedGroup('all');
                    }}
                    className={`shrink-0 min-h-[44px] sm:min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-cta-amber border-cta-amber text-studio-white'
                        : 'bg-studio-white/5 border-studio-white/15 text-slate-200 hover:border-amber-signal hover:text-studio-white'
                    }`}
                  >
                    {intent.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Intent Category Filter Tabs — clean mobile scroll fade + 44px touch targets */}
          <div className="mt-4 pt-4 border-t border-studio-white/10 flex items-center gap-2 overflow-x-auto lg:flex-wrap lg:overflow-visible scroll-rail-fade pb-1 lg:pb-0">
            <SlidersHorizontal className="w-4 h-4 text-slate-muted shrink-0 mr-1" aria-hidden="true" />
            {ECOSYSTEM_FILTERS.map((f) => {
              const active = selectedGroup === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedGroup(f.id)}
                  className={`shrink-0 min-h-[44px] sm:min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                    active
                      ? 'bg-navy border-amber-signal text-studio-white'
                      : 'bg-carbon border-studio-white/15 text-slate-200 hover:border-studio-white/40 hover:text-studio-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live routing status */}
        <p aria-live="polite" aria-atomic="true" className="mt-5 text-xs text-slate-200 tabular-nums">
          {hasQuery
            ? `${matchedCount} ${matchedCount === 1 ? 'cuenta oficial coincide' : 'cuentas oficiales coinciden'} con “${ecosystemQuery}” — priorizadas al inicio.`
            : `Mostrando ${displayedAccounts.length} de ${INSTAGRAM_ACCOUNTS.length} cuentas oficiales verificadas.`}
        </p>

        {/* 7 Official Instagram Accounts Balanced Bento Grid (6+6, 4+4+4, 6+6 — no cramped 3-col cards!) */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          {displayedAccounts.map((acc, index) => {
            const isTopRecommended = hasQuery && acc.matched && index === 0;
            const isSecondaryMatch = hasQuery && acc.matched && index > 0;
            const isUnmatched = hasQuery && !acc.matched;

            const colSpan =
              displayedAccounts.length === 7
                ? index < 2
                  ? 'lg:col-span-6'
                  : index < 5
                  ? 'lg:col-span-4'
                  : 'lg:col-span-6'
                : 'lg:col-span-4';

            return (
              <article
                key={acc.id}
                className={`group relative rounded-2xl flex flex-col justify-between transition-[border-color,background-color] duration-300 overflow-hidden ${colSpan} ${
                  isTopRecommended
                    ? 'bg-navy border-2 border-amber-signal'
                    : isSecondaryMatch
                    ? 'bg-carbon-elevated border border-amber-signal/70'
                    : isUnmatched
                    ? 'bg-carbon border border-studio-white/10'
                    : 'bg-carbon-elevated border border-studio-white/15 hover:border-studio-white/40'
                }`}
              >
                {/* Compact Editorial Visual Header Strip */}
                <div className="relative h-36 overflow-hidden bg-carbon">
                  <img
                    src={acc.featuredImage}
                    alt={`${acc.displayName} (${acc.handle})`}
                    width="640"
                    height="240"
                    loading="lazy"
                    decoding="async"
                    className={`ig-card-img w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 ${
                      isUnmatched ? 'grayscale-[45%] brightness-75' : ''
                    }`}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(11,15,20,0.42) 0%, rgba(11,15,20,0.92) 100%)',
                    }}
                  />

                  <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-carbon/92 border border-studio-white/20 text-xs font-bold text-studio-white">
                      <InstagramIcon className="w-3.5 h-3.5 text-amber-signal" />
                      <span>{acc.handle}</span>
                    </span>

                    {isTopRecommended ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cta-amber text-studio-white text-xs font-bold uppercase tracking-wider">
                        <Sparkles className="w-3 h-3" aria-hidden="true" />
                        <span>Canal Principal</span>
                      </span>
                    ) : isSecondaryMatch ? (
                      <span className="px-2.5 py-1 rounded-full bg-navy border border-amber-signal text-studio-white text-xs font-bold uppercase tracking-wider">
                        Coincide
                      </span>
                    ) : null}
                  </div>

                  {/* Account Identity + Real Metrics */}
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-studio-white leading-none truncate">
                        {acc.displayName}
                      </h3>
                      <p className="text-xs font-semibold text-amber-signal uppercase tracking-wider mt-1 truncate">
                        {acc.unitLabel}
                      </p>
                    </div>
                    <div className="text-right tabular-nums shrink-0">
                      <p className="text-xs font-bold text-studio-white">{acc.followers} seg.</p>
                      <p className="text-xs text-slate-200">{acc.posts} pub.</p>
                    </div>
                  </div>
                </div>

                {/* Account Content & Routing Actions (high-contrast text even when unmatched) */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-sm text-slate-200 leading-relaxed text-pretty">
                      {acc.focus}
                    </p>

                    {acc.id === 'semirrigidosviking' && (
                      <div className="mt-3 p-3 rounded-xl bg-carbon/90 border border-studio-white/12 space-y-1.5 text-xs text-slate-200">
                        <p className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-amber-signal shrink-0" aria-hidden="true" />
                          <span>Pío Díaz 593, Sáenz Peña, Buenos Aires</span>
                        </p>
                        <p className="flex items-center gap-2 tabular-nums">
                          <Phone className="w-3.5 h-3.5 text-amber-signal shrink-0" aria-hidden="true" />
                          <span>(011) 4757-4131</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5 text-amber-signal shrink-0" aria-hidden="true" />
                          <span>info@astillerosviking.com.ar</span>
                        </p>
                      </div>
                    )}

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {acc.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-md bg-studio-white/8 border border-studio-white/15 text-xs font-medium text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Uniform Single-Line Card Footer */}
                  <div className="mt-5 pt-4 border-t border-studio-white/12 flex flex-wrap items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => onFilterCatalogByBrand(acc.catalogBrand)}
                      className="min-h-[44px] sm:min-h-[36px] inline-flex items-center text-xs font-semibold text-slate-200 hover:text-studio-white underline underline-offset-4 cursor-pointer"
                    >
                      Ver {acc.catalogBrand} en catálogo
                    </button>

                    <a
                      href={acc.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`min-h-[44px] sm:min-h-[38px] rounded-lg inline-flex items-center gap-1.5 px-3.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                        isTopRecommended
                          ? 'bg-cta-amber hover:bg-cta-amber-hover text-studio-white'
                          : 'bg-studio-white text-carbon hover:bg-cta-amber hover:text-studio-white'
                      }`}
                    >
                      <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>Abrir {acc.handle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
