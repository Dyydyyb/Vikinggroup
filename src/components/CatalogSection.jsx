import { useMemo, useState, useEffect } from 'react';
import {
  Search,
  X,
  ArrowUpRight,
  Layers,
  ChevronDown,
  FileDown,
  LayoutGrid,
  Table2,
  Scale,
  Check,
} from 'lucide-react';
import { INSTAGRAM_ACCOUNTS } from '../data/instagramAccounts';
import { buildProductWhatsAppUrl } from '../data/brandAssets';
import ProductCard from './ProductCard';
import { InstagramIcon, WhatsAppIcon } from './Icons';

const BRAND_ORDER = [
  'Todos',
  'Polaris',
  'Mercury',
  'Generac',
  'Astilleros Viking',
  'Ecooter',
  'Kayaks',
];

const INITIAL_VISIBLE = 12;

export default function CatalogSection({
  products,
  routedResult,
  activeBrand,
  onBrandChange,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onSelectProduct,
  compareIds,
  onToggleCompare,
}) {
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [onlyWithPdf, setOnlyWithPdf] = useState(false);
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState('grid');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE);
  }, [activeBrand, activeCategory, searchQuery, onlyFeatured, onlyWithPdf, sortBy]);

  const { brandCounts, totalWithPdf } = useMemo(() => {
    const counts = { Todos: products.length };
    let pdfTotal = 0;
    for (const p of products) {
      counts[p.brand] = (counts[p.brand] || 0) + 1;
      if (p.pdfUrl) pdfTotal++;
    }
    return { brandCounts: counts, totalWithPdf: pdfTotal };
  }, [products]);

  const availableCategories = useMemo(() => {
    if (activeBrand === 'Todos') return [];
    const set = new Set();
    for (const p of products) {
      if (p.brand === activeBrand) set.add(p.category);
    }
    return Array.from(set);
  }, [products, activeBrand]);

  // Reuse pre-computed routedResult from App.jsx — zero duplicate NFD search runs!
  const { orderedProducts, contextualAccounts } = useMemo(() => {
    let list = searchQuery.trim() ? routedResult?.products || [] : products;

    if (activeBrand !== 'Todos') {
      list = list.filter((p) => p.brand === activeBrand);
    }

    if (activeCategory !== 'Todos' && activeBrand !== 'Todos') {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (onlyFeatured) {
      list = list.filter((p) => p.featured);
    }

    if (onlyWithPdf) {
      list = list.filter((p) => Boolean(p.pdfUrl));
    }

    // Apply clean sorting (fixes scrambled HP order on Mercury 4T / Generac kVA!)
    const sorted = [...list];
    if (sortBy === 'power-asc') {
      sorted.sort((a, b) => (a.powerValue ?? 999999) - (b.powerValue ?? 999999));
    } else if (sortBy === 'power-desc') {
      sorted.sort((a, b) => (b.powerValue ?? -1) - (a.powerValue ?? -1));
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name, 'es'));
    } else if (activeBrand === 'Todos' && !searchQuery.trim()) {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    } else if ((activeBrand === 'Mercury' || activeBrand === 'Generac') && !searchQuery.trim()) {
      // Natural ascending power order for marine outboards & industrial generators
      sorted.sort((a, b) => (a.powerValue ?? 999999) - (b.powerValue ?? 999999));
    }

    let accounts = [];
    if (searchQuery.trim()) {
      accounts = (routedResult?.matchedAccounts || []).slice(0, 2);
    } else if (activeBrand !== 'Todos') {
      const idVotes = {};
      sorted.slice(0, 10).forEach((p) => {
        (p.igAccounts || []).forEach((id, idx) => {
          idVotes[id] = (idVotes[id] || 0) + (3 - Math.min(idx, 2));
        });
      });
      accounts = Object.entries(idVotes)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 2)
        .map(([id]) => INSTAGRAM_ACCOUNTS.find((a) => a.id === id))
        .filter(Boolean);
    } else {
      accounts = [INSTAGRAM_ACCOUNTS[0], INSTAGRAM_ACCOUNTS[2]];
    }

    return { orderedProducts: sorted, contextualAccounts: accounts };
  }, [
    products,
    routedResult,
    activeBrand,
    activeCategory,
    searchQuery,
    onlyFeatured,
    onlyWithPdf,
    sortBy,
  ]);

  const displayedProducts = orderedProducts.slice(0, visibleCount);
  const remaining = orderedProducts.length - displayedProducts.length;
  const compareFull = compareIds.length >= 3;

  const hasActiveFilters =
    activeBrand !== 'Todos' ||
    searchQuery.trim().length > 0 ||
    onlyFeatured ||
    onlyWithPdf ||
    sortBy !== 'default';

  return (
    <section
      id="catalogo"
      className="py-16 lg:py-24 bg-technical-white border-t border-hairline scroll-mt-20 lg:scroll-mt-32"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Heading & Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-8 border-b border-hairline">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.015em] text-carbon leading-[0.98] text-balance">
              Catálogo Oficial Viking Group Argentina
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-spec max-w-2xl leading-relaxed text-pretty">
              Explorá cada unidad para revisar especificaciones clave, descargar brochures PDF oficiales, comparar hasta 3 equipos y cotizar directo por WhatsApp o email corporativo.
            </p>
          </div>

          <div
            role="search"
            aria-label="Filtrar catálogo oficial"
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto"
          >
            <div className="relative flex-1 lg:w-96">
              <Search
                className="w-4 h-4 text-slate-spec absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                name="catalog-search"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar modelo, HP o kVA (ej. Verado, 729 kVA)..."
                aria-label="Filtrar catálogo por modelo o especificación"
                className="w-full min-h-[44px] rounded-xl bg-studio-white border border-slate-300 focus:border-navy pl-10 pr-11 py-2.5 text-sm text-carbon placeholder:text-slate-spec"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Borrar filtro de búsqueda"
                  className="absolute right-0 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-slate-spec hover:text-carbon cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Brand Tabs Row — horizontal rail with mobile fade cue + 44px touch targets */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto lg:flex-wrap lg:overflow-visible scroll-rail-fade pb-2 lg:pb-0">
          {BRAND_ORDER.map((brand) => {
            const active = activeBrand === brand;
            return (
              <button
                key={brand}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  onBrandChange(brand);
                  onCategoryChange('Todos');
                }}
                className={`shrink-0 min-h-[44px] rounded-lg px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? 'bg-carbon border-carbon text-studio-white'
                    : 'bg-studio-white border-hairline text-carbon hover:border-navy hover:text-navy'
                }`}
              >
                <span>{brand}</span>
                <span
                  className={`ml-2 text-xs tabular-nums ${
                    active ? 'text-amber-signal' : 'text-slate-spec'
                  }`}
                >
                  {brandCounts[brand] || 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Category Sub-Filters */}
        {availableCategories.length > 1 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={activeCategory === 'Todos'}
              onClick={() => onCategoryChange('Todos')}
              className={`min-h-[44px] sm:min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                activeCategory === 'Todos'
                  ? 'bg-navy border-navy text-studio-white'
                  : 'bg-studio-white border-hairline text-slate-spec hover:border-navy hover:text-navy'
              }`}
            >
              Todas las líneas de {activeBrand}
            </button>
            {availableCategories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onCategoryChange(cat)}
                  className={`min-h-[44px] sm:min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-navy border-navy text-studio-white'
                      : 'bg-studio-white border-hairline text-slate-spec hover:border-navy hover:text-navy'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* B2B Engineering Toolbar: PDF Filter, Featured Toggle, Numeric Power Sort & Grid/Table Switch */}
        <div className="mt-4 pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={onlyWithPdf}
              onClick={() => setOnlyWithPdf((v) => !v)}
              className={`min-h-[44px] sm:min-h-[38px] rounded-lg inline-flex items-center gap-2 px-3.5 text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                onlyWithPdf
                  ? 'bg-navy border-navy text-studio-white'
                  : 'bg-studio-white border-slate-300 text-carbon hover:border-navy'
              }`}
            >
              <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">Con Brochure PDF ({totalWithPdf})</span>
            </button>

            <button
              type="button"
              aria-pressed={onlyFeatured}
              onClick={() => setOnlyFeatured((v) => !v)}
              className={`min-h-[44px] sm:min-h-[38px] rounded-lg inline-flex items-center gap-2 px-3.5 text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                onlyFeatured
                  ? 'bg-navy border-navy text-studio-white'
                  : 'bg-studio-white border-slate-300 text-carbon hover:border-navy'
              }`}
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{onlyFeatured ? 'Solo Destacados' : 'Destacados'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2">
              <label
                htmlFor="catalog-sort"
                className="text-xs font-semibold uppercase tracking-wider text-slate-spec"
              >
                Orden:
              </label>
              <select
                id="catalog-sort"
                name="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="min-h-[44px] sm:min-h-[38px] rounded-lg bg-studio-white border border-slate-300 px-3 text-xs font-semibold text-carbon cursor-pointer"
              >
                <option value="default">Sugerido / Potencia</option>
                <option value="power-asc">Potencia (HP / kVA menor a mayor)</option>
                <option value="power-desc">Potencia (HP / kVA mayor a menor)</option>
                <option value="name-asc">Nombre (A–Z)</option>
              </select>
            </div>

            <div
              role="group"
              aria-label="Modo de visualización del catálogo"
              className="inline-flex rounded-lg overflow-hidden border border-slate-300 bg-studio-white"
            >
              <button
                type="button"
                aria-label="Vista en grilla"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-carbon text-studio-white'
                    : 'text-slate-spec hover:text-carbon'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Grilla</span>
              </button>
              <button
                type="button"
                aria-label="Vista en tabla B2B"
                aria-pressed={viewMode === 'table'}
                onClick={() => setViewMode('table')}
                className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 text-xs font-bold uppercase tracking-wider border-l border-slate-300 cursor-pointer transition-colors ${
                  viewMode === 'table'
                    ? 'bg-carbon text-studio-white'
                    : 'text-slate-spec hover:text-carbon'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Tabla B2B</span>
              </button>
            </div>
          </div>
        </div>

        {/* Context-Aware Official Instagram Unit Banner (shown when filtering/searching to reduce mobile noise) */}
        {(searchQuery.trim() || activeBrand !== 'Todos') && contextualAccounts.length > 0 && (
          <div className="mt-5 p-4 rounded-2xl bg-carbon text-studio-white border border-studio-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <div className="p-2.5 rounded-xl bg-navy border border-studio-white/15 text-amber-signal shrink-0">
                <InstagramIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display text-lg font-bold uppercase tracking-wide text-studio-white leading-tight">
                  {searchQuery.trim()
                    ? `Canal oficial en Instagram para “${searchQuery}”`
                    : `Cuentas oficiales en Instagram para ${activeBrand}`}
                </p>
                <p className="text-xs text-slate-200 mt-0.5">
                  Conectamos cada línea del catálogo con su unidad de negocio especializada.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {contextualAccounts.map((acc) => (
                <a
                  key={acc.id}
                  href={acc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-2 px-3.5 bg-studio-white/10 hover:bg-cta-amber border border-studio-white/20 hover:border-cta-amber text-xs font-semibold text-studio-white transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                  <span>{acc.handle}</span>
                  <span className="text-slate-200 tabular-nums hidden sm:inline">
                    ({acc.followers} seg.)
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Active Result Count (aria-live) & Reset */}
        <div
          aria-live="polite"
          aria-atomic="true"
          className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-spec"
        >
          <p className="tabular-nums">
            Mostrando <strong className="text-carbon">{displayedProducts.length}</strong> de{' '}
            <strong className="text-carbon">{orderedProducts.length}</strong> modelos oficiales
            {activeBrand !== 'Todos' ? ` en ${activeBrand}` : ''}
            {activeCategory !== 'Todos' ? ` · ${activeCategory}` : ''}
            {onlyWithPdf ? ' · con PDF oficial' : ''}
            {searchQuery.trim() ? ` para “${searchQuery}”` : ''}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                onBrandChange('Todos');
                onCategoryChange('Todos');
                onSearchChange('');
                setOnlyFeatured(false);
                setOnlyWithPdf(false);
                setSortBy('default');
              }}
              className="min-h-[44px] sm:min-h-[32px] text-xs font-bold text-navy hover:text-cta-amber underline underline-offset-4 cursor-pointer"
            >
              Restablecer filtros
            </button>
          )}
        </div>

        {/* Results: Showroom Grid OR B2B Engineering Specification Table */}
        {displayedProducts.length > 0 ? (
          <>
            {viewMode === 'grid' ? (
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {displayedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpenDetail={onSelectProduct}
                    isCompared={compareIds.includes(product.id)}
                    compareFull={compareFull}
                    onToggleCompare={onToggleCompare}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-2xl bg-studio-white border border-hairline overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[780px]">
                  <thead>
                    <tr className="bg-navy text-studio-white text-xs uppercase tracking-wider">
                      <th scope="col" className="py-3 px-4 font-bold">
                        Modelo / Línea
                      </th>
                      <th scope="col" className="py-3 px-4 font-bold">
                        Marca
                      </th>
                      <th scope="col" className="py-3 px-4 font-bold">
                        Especificaciones Clave
                      </th>
                      <th scope="col" className="py-3 px-4 font-bold">
                        Brochure
                      </th>
                      <th scope="col" className="py-3 px-4 font-bold text-right">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline text-sm">
                    {displayedProducts.map((product) => {
                      const isCompared = compareIds.includes(product.id);
                      return (
                        <tr
                          key={product.id}
                          className="hover:bg-technical-white transition-colors"
                        >
                          <td className="py-3 px-4">
                            <button
                              type="button"
                              onClick={() => onSelectProduct(product)}
                              className="text-left group cursor-pointer"
                            >
                              <p className="font-display text-lg font-extrabold uppercase text-carbon group-hover:text-navy leading-tight">
                                {product.name}
                              </p>
                              <p className="text-xs text-slate-spec">
                                {product.category} · {product.subcategory}
                              </p>
                            </button>
                          </td>
                          <td className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-navy">
                            {product.brand}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex flex-wrap gap-1.5 tabular-nums">
                              {(product.highlights || []).map((hl) => (
                                <span
                                  key={hl}
                                  className="px-2 py-0.5 bg-technical-white border border-hairline text-xs font-medium text-slate-spec"
                                >
                                  {hl}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            {product.pdfUrl ? (
                              <a
                                href={product.pdfUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-2.5 bg-technical-white hover:bg-navy hover:text-studio-white border border-hairline text-navy text-xs font-bold uppercase tracking-wider transition-colors"
                              >
                                <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>PDF</span>
                              </a>
                            ) : (
                              <span className="text-xs text-slate-spec">A pedido</span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                aria-pressed={isCompared}
                                disabled={!isCompared && compareFull}
                                onClick={() => onToggleCompare(product)}
                                className={`min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-1 px-2.5 text-xs font-semibold border cursor-pointer disabled:opacity-45 ${
                                  isCompared
                                    ? 'bg-navy border-navy text-studio-white'
                                    : 'bg-studio-white border-hairline text-carbon hover:border-navy'
                                }`}
                              >
                                {isCompared ? (
                                  <Check className="w-3.5 h-3.5 text-amber-signal" aria-hidden="true" />
                                ) : (
                                  <Scale className="w-3.5 h-3.5 text-navy" aria-hidden="true" />
                                )}
                                <span>{isCompared ? 'En lista' : 'Comparar'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => onSelectProduct(product)}
                                className="min-h-[44px] sm:min-h-[36px] px-3 bg-studio-white hover:bg-technical-white border border-slate-300 text-xs font-bold uppercase tracking-wider text-carbon cursor-pointer"
                              >
                                Ficha
                              </button>
                              <a
                                href={buildProductWhatsAppUrl(product)}
                                target="_blank"
                                rel="noreferrer"
                                className="min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 bg-cta-amber hover:bg-cta-amber-hover text-studio-white text-xs font-bold uppercase tracking-wider transition-colors"
                              >
                                <WhatsAppIcon className="w-3.5 h-3.5" />
                                <span>Cotizar</span>
                              </a>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {remaining > 0 && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 16)}
                  className="min-h-[44px] rounded-xl inline-flex items-center gap-2 px-6 py-3 bg-carbon hover:bg-navy text-studio-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <span>Cargar más modelos ({Math.min(remaining, 16)})</span>
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(orderedProducts.length)}
                  className="min-h-[44px] rounded-xl px-6 py-3 bg-studio-white hover:bg-hairline/40 border border-slate-300 text-carbon text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer tabular-nums"
                >
                  Ver los {orderedProducts.length} modelos
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-8 p-10 bg-studio-white border border-hairline text-center">
            <p className="font-display text-2xl font-bold uppercase text-carbon">
              {searchQuery.trim()
                ? `Sin coincidencias exactas para “${searchQuery}”`
                : 'No hay modelos que coincidan con los filtros activos'}
            </p>
            <p className="mt-2 text-sm text-slate-spec max-w-md mx-auto text-pretty">
              {onlyWithPdf
                ? 'Esta combinación de marca o búsqueda no posee brochures PDF publicados en fábrica. Probá desactivar “Con Brochure PDF” o solicitar la ficha técnica por WhatsApp.'
                : 'Probá buscando por marca (Polaris, Mercury, Generac, Ecooter, Kayaks) o categoría (RZR, Ranger NorthStar, Mercury 4T, Verado, Inverter, Semirrígido).'}
            </p>
            <button
              type="button"
              onClick={() => {
                onBrandChange('Todos');
                onCategoryChange('Todos');
                onSearchChange('');
                setOnlyFeatured(false);
                setOnlyWithPdf(false);
                setSortBy('default');
              }}
              className="mt-5 min-h-[44px] px-5 py-2.5 bg-navy hover:bg-cta-amber text-studio-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Ver catálogo completo
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
