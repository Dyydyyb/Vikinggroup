import { useState, useRef, useEffect, useMemo, useCallback, lazy, Suspense } from 'react';
import { CATALOG_INDEX } from './data/catalogIndex';
import { routeUserIntent } from './data/instagramAccounts';
import Navbar from './components/Navbar';
import HeroRouter from './components/HeroRouter';
import TrustBar from './components/TrustBar';
import BrandBento from './components/BrandBento';
import CatalogSection from './components/CatalogSection';
import InstagramEcosystem from './components/InstagramEcosystem';
import HeritageSection from './components/HeritageSection';
import ContactFooter from './components/ContactFooter';
import CompareTray from './components/CompareTray';

const ProductDrawer = lazy(() => import('./components/ProductDrawer'));
const CompareModal = lazy(() => import('./components/CompareModal'));
const ErpShell = lazy(() => import('./components/erp/ErpShell'));

const SECTION_IDS = ['inicio', 'divisiones', 'catalogo', 'ecosistema-instagram', 'nosotros', 'contacto'];

function getScrollBehavior() {
  return typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth';
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [ecosystemQuery, setEcosystemQuery] = useState('');
  const [activeBrand, setActiveBrand] = useState('Todos');
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [activeSection, setActiveSection] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(() => {
    if (typeof window === 'undefined') return null;
    const modelId = new URLSearchParams(window.location.search).get('modelo');
    return modelId ? CATALOG_INDEX.find((p) => p.id === modelId) || null : null;
  });
  const [compareIds, setCompareIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [isErpMode, setIsErpMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('app') === 'erp' || window.location.hash === '#erp';
  });

  const heroSearchInputRef = useRef(null);
  const modalOpenerRef = useRef(null);

  // Single pre-normalized search computation shared across Hero, Catalog & Ecosystem
  const routedResult = useMemo(
    () => routeUserIntent(searchQuery, CATALOG_INDEX),
    [searchQuery]
  );

  const compareItems = useMemo(
    () => compareIds.map((id) => CATALOG_INDEX.find((p) => p.id === id)).filter(Boolean),
    [compareIds]
  );

  // Zero-scroll-listener active section spy via IntersectionObserver
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Power-user "/" keyboard shortcut to focus search + browser Back support for ProductDrawer
  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        e.key === '/' &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !selectedProduct &&
        !compareOpen &&
        !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '')
      ) {
        e.preventDefault();
        heroSearchInputRef.current?.focus();
        heroSearchInputRef.current?.scrollIntoView({
          behavior: getScrollBehavior(),
          block: 'center',
        });
      }
    };

    const onPopState = () => {
      const modelId = new URLSearchParams(window.location.search).get('modelo');
      setSelectedProduct(
        modelId ? CATALOG_INDEX.find((p) => p.id === modelId) || null : null
      );
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('popstate', onPopState);
    };
  }, [selectedProduct, compareOpen]);

  const restoreModalOpenerFocus = useCallback(() => {
    const opener = modalOpenerRef.current;
    modalOpenerRef.current = null;
    if (opener && typeof opener.focus === 'function') {
      requestAnimationFrame(() => {
        opener.focus();
      });
    }
  }, []);

  const handleSelectProduct = useCallback((product) => {
    if (typeof document !== 'undefined' && !modalOpenerRef.current) {
      modalOpenerRef.current = document.activeElement;
    }
    setSelectedProduct(product);
    if (typeof window !== 'undefined' && product?.id) {
      const url = new URL(window.location.href);
      url.searchParams.set('modelo', product.id);
      window.history.pushState({ modelo: product.id }, '', url);
    }
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setSelectedProduct(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.searchParams.has('modelo')) {
        url.searchParams.delete('modelo');
        window.history.replaceState({}, '', url);
      }
    }
    restoreModalOpenerFocus();
  }, [restoreModalOpenerFocus]);

  const handleOpenCompare = useCallback(() => {
    if (typeof document !== 'undefined' && !modalOpenerRef.current) {
      modalOpenerRef.current = document.activeElement;
    }
    setCompareOpen(true);
  }, []);

  const handleCloseCompare = useCallback(() => {
    setCompareOpen(false);
    restoreModalOpenerFocus();
  }, [restoreModalOpenerFocus]);

  const handleToggleCompare = useCallback((product) => {
    setCompareIds((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      }
      if (prev.length >= 3) return prev;
      return [...prev, product.id];
    });
  }, []);

  const handleRemoveCompare = useCallback((id) => {
    setCompareIds((prev) => {
      const next = prev.filter((item) => item !== id);
      if (next.length < 2) setCompareOpen(false);
      return next;
    });
  }, []);

  const handleHeroSearchChange = useCallback((value) => {
    setSearchQuery(value);
    setEcosystemQuery(value);
  }, []);

  const handleJumpToCatalog = useCallback((brand = 'Todos', queryOverride = null) => {
    setActiveBrand(brand);
    setActiveCategory('Todos');
    if (queryOverride !== null) {
      setSearchQuery(queryOverride);
      setEcosystemQuery(queryOverride);
    } else if (brand !== 'Todos') {
      setSearchQuery('');
      setEcosystemQuery(brand);
    }
    const el = document.getElementById('catalogo');
    if (el) {
      el.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
    }
  }, []);

  const handleJumpToEcosystem = useCallback((query = '') => {
    if (query) setEcosystemQuery(query);
    const el = document.getElementById('ecosistema-instagram');
    if (el) {
      el.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
    }
  }, []);

  const handleFocusHeroSearch = useCallback(() => {
    const el = document.getElementById('inicio');
    if (el) el.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
    setTimeout(() => {
      heroSearchInputRef.current?.focus();
    }, 180);
  }, []);

  const handleOpenErp = useCallback(() => {
    setIsErpMode(true);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('app', 'erp');
      url.hash = '';
      window.history.replaceState({}, '', url.toString());
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleExitErp = useCallback(() => {
    setIsErpMode(false);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('app');
      if (url.hash === '#erp') url.hash = '';
      window.history.replaceState({}, '', url.toString());
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  if (isErpMode) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-carbon text-studio-white flex items-center justify-center p-6">
            <div className="rounded-2xl border border-studio-white/15 bg-carbon-elevated px-6 py-5 text-center space-y-2">
              <p className="font-display text-xl uppercase tracking-wider text-amber-signal font-bold">
                Viking Group ERP &amp; CRM
              </p>
              <p className="text-sm text-slate-300">Cargando tablero ejecutivo, inventario y pipeline...</p>
            </div>
          </div>
        }
      >
        <ErpShell onExitErp={handleExitErp} />
      </Suspense>
    );
  }

  const isModalOpen = Boolean(selectedProduct) || compareOpen;

  return (
    <div className="min-h-screen flex flex-col bg-technical-white text-carbon">
      {/* Skip-to-content accessibility link (WCAG 2.4.1) */}
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-cta-amber focus:text-studio-white focus:px-4 focus:py-3 focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider"
      >
        Saltar al contenido principal
      </a>

      {/* Background application shell marked inert while any modal dialog is active */}
      <div
        inert={isModalOpen}
        className="flex-1 flex flex-col"
      >
        <Navbar
          activeSection={activeSection}
          onFocusHeroSearch={handleFocusHeroSearch}
          onOpenErp={handleOpenErp}
        />

        <main id="contenido-principal" className="flex-1">
          <HeroRouter
            products={CATALOG_INDEX}
            searchQuery={searchQuery}
            routedResult={routedResult}
            onSearchChange={handleHeroSearchChange}
            onSelectProduct={handleSelectProduct}
            onJumpToCatalog={handleJumpToCatalog}
            onJumpToEcosystem={handleJumpToEcosystem}
            searchInputRef={heroSearchInputRef}
          />

          <TrustBar />

          <BrandBento
            products={CATALOG_INDEX}
            onSelectDivision={(brand) => handleJumpToCatalog(brand)}
          />

          <CatalogSection
            products={CATALOG_INDEX}
            routedResult={routedResult}
            activeBrand={activeBrand}
            onBrandChange={setActiveBrand}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            searchQuery={searchQuery}
            onSearchChange={handleHeroSearchChange}
            onSelectProduct={handleSelectProduct}
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
          />

          <InstagramEcosystem
            products={CATALOG_INDEX}
            ecosystemQuery={ecosystemQuery}
            sharedSearchQuery={searchQuery}
            sharedRoutedResult={routedResult}
            onEcosystemQueryChange={setEcosystemQuery}
            onFilterCatalogByBrand={(brand) => handleJumpToCatalog(brand)}
          />

          <HeritageSection onJumpToCatalog={(brand) => handleJumpToCatalog(brand)} />
        </main>

        <ContactFooter
          onJumpToCatalog={(brand) => handleJumpToCatalog(brand)}
          hasCompareTray={compareItems.length > 0}
        />

        {/* Sticky Multi-Model Comparator & Joint Quote Tray (replaces occluding WhatsApp FAB) */}
        <CompareTray
          items={compareItems}
          onRemove={handleRemoveCompare}
          onClear={() => setCompareIds([])}
          onOpenCompare={handleOpenCompare}
        />
      </div>

      {/* Lazy-Loaded Technical Specification Slide-Over Drawer */}
      <Suspense fallback={null}>
        {selectedProduct && (
          <ProductDrawer
            product={selectedProduct}
            onClose={handleCloseDrawer}
            isCompared={compareIds.includes(selectedProduct.id)}
            compareFull={compareIds.length >= 3}
            onToggleCompare={handleToggleCompare}
          />
        )}
      </Suspense>

      {/* Lazy-Loaded Side-by-Side Technical Comparator Modal */}
      <Suspense fallback={null}>
        {compareOpen && compareItems.length >= 2 && (
          <CompareModal
            items={compareItems}
            onClose={handleCloseCompare}
            onRemove={handleRemoveCompare}
          />
        )}
      </Suspense>
    </div>
  );
}
