import { useState } from 'react';
import { Menu, X, Phone, MapPin, Truck, Search, LayoutDashboard } from 'lucide-react';
import { BRAND_LOGOS, COMPANY_INFO, buildWhatsAppUrl } from '../data/brandAssets';
import { WhatsAppIcon } from './Icons';

const NAV_LINKS = [
  { id: 'divisiones', label: 'Divisiones', href: '#divisiones' },
  { id: 'catalogo', label: 'Catálogo Oficial', href: '#catalogo' },
  { id: 'ecosistema-instagram', label: 'Ecosistema Instagram', href: '#ecosistema-instagram' },
  { id: 'nosotros', label: 'Astillero & Nosotros', href: '#nosotros' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
];

export default function Navbar({ activeSection, onFocusHeroSearch, onOpenErp }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const generalWhatsApp = buildWhatsAppUrl(
    'Hola Viking Group Argentina, quiero recibir asesoramiento comercial sobre sus productos.'
  );

  return (
    <header className="sticky top-0 z-40 bg-carbon/95 backdrop-blur-sm border-b border-studio-white/10">
      {/* Top Institutional Utility Strip */}
      <div className="hidden lg:block bg-navy-deep border-b border-studio-white/10 text-slate-200 text-xs">
        <div className="max-w-[1536px] mx-auto px-6 lg:px-10 h-9 flex items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <a
              href={COMPANY_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-studio-white transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-signal" aria-hidden="true" />
              <span>{COMPANY_INFO.address}</span>
            </a>
            <span className="h-3 w-px bg-studio-white/15" aria-hidden="true" />
            <a
              href={COMPANY_INFO.landlineHref}
              className="inline-flex items-center gap-1.5 tabular-nums hover:text-studio-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-signal" aria-hidden="true" />
              <span>Astillero: {COMPANY_INFO.landlineDisplay}</span>
            </a>
            <span className="h-3 w-px bg-studio-white/15" aria-hidden="true" />
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hover:text-studio-white transition-colors"
            >
              {COMPANY_INFO.email}
            </a>
          </div>
          <div className="inline-flex items-center gap-2 text-slate-100 font-medium">
            <Truck className="w-3.5 h-3.5 text-amber-signal" aria-hidden="true" />
            <span>{COMPANY_INFO.shippingPromise} · Concesionario Oficial Polaris &amp; Mercury</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-3 sm:gap-4">
        <a
          href="#inicio"
          className="flex items-center shrink-0 min-h-[44px]"
          aria-label="Viking Group Argentina — Ir al inicio"
        >
          <img
            src={BRAND_LOGOS.vikingHeader}
            alt="Viking Group Argentina"
            width="136"
            height="40"
            className="h-9 sm:h-10 w-auto object-contain brightness-0 invert"
          />
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`py-2 text-sm font-medium tracking-wide transition-colors border-b-2 ${
                  isActive
                    ? 'text-studio-white border-amber-signal'
                    : 'text-slate-200 border-transparent hover:text-studio-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onFocusHeroSearch();
            }}
            aria-label="Ir al buscador inteligente (atajo /)"
            className="rounded-lg inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] sm:px-3.5 text-xs font-semibold uppercase tracking-wider text-slate-100 border border-studio-white/20 hover:border-amber-signal hover:text-studio-white transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4 text-amber-signal" aria-hidden="true" />
            <span className="hidden sm:inline">Buscador</span>
            <kbd className="hidden xl:inline-block px-1.5 py-0.5 rounded text-xs font-mono text-slate-300 border border-studio-white/20 bg-studio-white/5">
              /
            </kbd>
          </button>

          {onOpenErp && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenErp();
              }}
              aria-label="Abrir Portal ERP y CRM de Viking Group"
              className="rounded-lg hidden sm:inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 text-xs font-semibold uppercase tracking-wider text-studio-white bg-navy/90 border border-amber-signal/50 hover:border-amber-signal hover:bg-navy transition-colors cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4 text-amber-signal" aria-hidden="true" />
              <span>ERP</span>
            </button>
          )}

          <a
            href={generalWhatsApp}
            target="_blank"
            rel="noreferrer"
            aria-label="Cotizar por WhatsApp"
            className="rounded-lg inline-flex items-center justify-center gap-2 min-h-[44px] bg-cta-amber hover:bg-cta-amber-hover text-studio-white px-3.5 sm:px-4 text-xs sm:text-sm font-semibold tracking-wide transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Cotizar</span>
            <span className="hidden md:inline">por WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="lg:hidden rounded-lg inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-slate-100 hover:text-studio-white border border-studio-white/20 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-carbon border-t border-studio-white/10 px-4 py-5 space-y-4"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`min-h-[44px] flex items-center px-3 text-base font-medium border-b border-studio-white/10 ${
                    isActive
                      ? 'text-studio-white bg-navy'
                      : 'text-slate-100 hover:bg-studio-white/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {onOpenErp && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenErp();
              }}
              className="w-full min-h-[44px] px-3.5 rounded-lg inline-flex items-center justify-between text-sm font-semibold uppercase tracking-wider text-studio-white bg-navy/90 border border-amber-signal/50 hover:border-amber-signal transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <LayoutDashboard className="w-4 h-4 text-amber-signal" aria-hidden="true" />
                Portal ERP & CRM
              </span>
              <span className="text-xs font-mono text-amber-signal">Abrir</span>
            </button>
          )}

          <div className="pt-2 space-y-1 text-xs text-slate-200">
            <a
              href={COMPANY_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] flex items-center gap-2 hover:text-studio-white"
            >
              <MapPin className="w-4 h-4 text-amber-signal shrink-0" aria-hidden="true" />
              <span>{COMPANY_INFO.address}</span>
            </a>
            <a
              href={COMPANY_INFO.landlineHref}
              className="min-h-[44px] flex items-center gap-2 tabular-nums hover:text-studio-white"
            >
              <Phone className="w-4 h-4 text-amber-signal shrink-0" aria-hidden="true" />
              <span>
                WhatsApp: {COMPANY_INFO.whatsappDisplay} · Tel: {COMPANY_INFO.landlineDisplay}
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
