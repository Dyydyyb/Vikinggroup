import { useState, useEffect, useRef } from 'react';
import {
  X,
  FileDown,
  CheckCircle2,
  ArrowUpRight,
  ExternalLink,
  Mail,
  Printer,
  Scale,
  Check,
} from 'lucide-react';
import {
  buildProductWhatsAppUrl,
  buildProductEmailUrl,
  buildWhatsAppUrl,
  COMPANY_INFO,
} from '../data/brandAssets';
import { INSTAGRAM_ACCOUNTS } from '../data/instagramAccounts';
import { InstagramIcon, WhatsAppIcon } from './Icons';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProductDrawer({
  product,
  onClose,
  isCompared,
  compareFull,
  onToggleCompare,
}) {
  const [details, setDetails] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const openerRef = useRef(null);

  // Lazy-load the heavy specs & multi-angle gallery chunk on demand
  useEffect(() => {
    let active = true;
    setSelectedIndex(0);
    setDetails(null);
    if (!product) return undefined;

    import('../data/catalogDetails').then(({ CATALOG_DETAILS }) => {
      if (active) {
        setDetails(CATALOG_DETAILS[product.id] || null);
      }
    });
    return () => {
      active = false;
    };
  }, [product?.id]);

  // Full WAI-ARIA Dialog focus management: save opener, focus close button, trap Tab, restore focus on close
  useEffect(() => {
    if (!product) return undefined;

    openerRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close control immediately on next frame
    const raf = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (openerRef.current && typeof openerRef.current.focus === 'function') {
        openerRef.current.focus();
      }
    };
  }, [product, onClose]);

  if (!product) return null;

  const waUrl = buildProductWhatsAppUrl(product);
  const emailUrl = buildProductEmailUrl(product);
  const requestPdfUrl = buildWhatsAppUrl(
    `Hola Viking Group Argentina, solicito la ficha técnica oficial en PDF del modelo ${product.brand} ${product.name} (${product.category}).`
  );

  const gallery = details?.gallery?.length
    ? details.gallery
    : [{ url: product.image, fit: product.imageFit }];

  const activeMedia = gallery[selectedIndex] || gallery[0];
  const isStudioFrame = activeMedia.fit === 'contain';

  const linkedAccounts = (product.igAccounts || [])
    .map((id) => INSTAGRAM_ACCOUNTS.find((a) => a.id === id))
    .filter(Boolean)
    .slice(0, 2);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-product-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-carbon/75 backdrop-blur-[2px]"
      />

      {/* Slide-Over Engineering Sheet */}
      <div
        ref={dialogRef}
        className="relative z-10 w-full max-w-2xl bg-technical-white text-carbon h-full overflow-y-auto shadow-2xl border-l border-slate-300 flex flex-col"
      >
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-20 bg-carbon text-studio-white px-5 sm:px-6 py-4 flex items-center justify-between gap-4 border-b border-studio-white/10">
          <div className="min-w-0">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-signal">
              {product.brand} · {product.category}
            </span>
            <h2
              id="drawer-product-title"
              className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight leading-none mt-0.5 text-balance"
            >
              {product.name}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha técnica"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center bg-studio-white/10 hover:bg-studio-white/20 text-studio-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Media Gallery with Per-Image Studio vs Action Fit (no violent crop jump) */}
        <div className="bg-studio-white border-b border-hairline p-4 sm:p-6">
          <div
            className={`aspect-[16/10] w-full rounded-2xl overflow-hidden border border-hairline flex items-center justify-center ${
              isStudioFrame ? 'bg-studio-white' : 'bg-carbon'
            }`}
          >
            <img
              src={activeMedia.url}
              alt={`${product.brand} ${product.name} — vista ${selectedIndex + 1}`}
              width="640"
              height="400"
              className={`w-full h-full ${
                isStudioFrame ? 'object-contain p-4' : 'object-cover'
              }`}
            />
          </div>

          {gallery.length > 1 && (
            <div
              role="group"
              aria-label={`Galería de vistas de ${product.name}`}
              className="mt-3 flex items-center gap-2 overflow-x-auto pb-1"
            >
              {gallery.map((item, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={item.url}
                    type="button"
                    aria-label={`Ver imagen ${idx + 1} de ${gallery.length} de ${product.name}`}
                    aria-pressed={isActive}
                    onClick={() => setSelectedIndex(idx)}
                    className={`w-20 h-14 rounded-lg shrink-0 border overflow-hidden cursor-pointer transition-colors ${
                      item.fit === 'contain' ? 'bg-studio-white p-1' : 'bg-carbon'
                    } ${
                      isActive
                        ? 'border-cta-amber ring-2 ring-cta-amber'
                        : 'border-hairline hover:border-navy'
                    }`}
                  >
                    <img
                      src={item.url}
                      alt=""
                      width="80"
                      height="56"
                      className={`w-full h-full ${
                        item.fit === 'contain' ? 'object-contain' : 'object-cover'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Technical Body */}
        <div className="p-5 sm:p-6 space-y-6 flex-1">
          {/* Summary & Highlights */}
          <div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed text-pretty">
              {product.summary}
            </p>
            {product.highlights?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {product.highlights.map((hl) => (
                  <span
                    key={hl}
                    className="px-3 py-1 rounded-md bg-navy text-studio-white text-xs font-bold uppercase tracking-wider tabular-nums"
                  >
                    {hl}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Primary + B2B Actions */}
          <div className="space-y-2.5 no-print">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-h-[46px] rounded-xl inline-flex items-center justify-center gap-2 px-5 py-3 bg-cta-amber hover:bg-cta-amber-hover text-studio-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors text-center"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Cotizar por WhatsApp</span>
              </a>

              {product.pdfUrl ? (
                <a
                  href={product.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[46px] rounded-xl inline-flex items-center justify-center gap-2 px-4 py-3 bg-navy hover:bg-navy-hover text-studio-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <FileDown className="w-4 h-4 text-amber-signal" aria-hidden="true" />
                  <span>Brochure PDF</span>
                </a>
              ) : (
                <a
                  href={requestPdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[46px] rounded-xl inline-flex items-center justify-center gap-2 px-4 py-3 bg-studio-white hover:bg-hairline/50 border border-slate-300 text-carbon text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <FileDown className="w-4 h-4 text-navy" aria-hidden="true" />
                  <span>Solicitar Ficha PDF</span>
                </a>
              )}
            </div>

            {/* B2B Corporate Email, Compare & Print Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <a
                href={emailUrl}
                className="min-h-[44px] rounded-lg inline-flex items-center justify-center gap-1.5 px-3 bg-studio-white hover:bg-navy hover:text-studio-white border border-slate-300 text-carbon text-xs font-semibold transition-colors"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Cotizar por Email</span>
              </a>

              <button
                type="button"
                aria-pressed={isCompared}
                disabled={!isCompared && compareFull}
                onClick={() => onToggleCompare(product)}
                className={`min-h-[44px] rounded-lg inline-flex items-center justify-center gap-1.5 px-3 border text-xs font-semibold transition-colors cursor-pointer disabled:opacity-45 ${
                  isCompared
                    ? 'bg-navy border-navy text-studio-white'
                    : 'bg-studio-white border-slate-300 text-carbon hover:border-navy'
                }`}
              >
                {isCompared ? (
                  <Check className="w-3.5 h-3.5 text-amber-signal" aria-hidden="true" />
                ) : (
                  <Scale className="w-3.5 h-3.5 text-navy" aria-hidden="true" />
                )}
                <span>{isCompared ? 'En comparador' : 'Agregar a lista'}</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[44px] rounded-lg inline-flex items-center justify-center gap-1.5 px-3 bg-studio-white hover:bg-hairline/50 border border-slate-300 text-carbon text-xs font-semibold transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-navy" aria-hidden="true" />
                <span>Imprimir ficha</span>
              </button>
            </div>
          </div>

          {/* Factory Features / Bullets */}
          {details?.bullets?.length > 0 && (
            <div className="rounded-2xl bg-studio-white border border-hairline p-4 sm:p-5">
              <h3 className="font-display text-lg font-bold uppercase tracking-wide text-carbon">
                Equipamiento &amp; Diferenciales Clave
              </h3>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {details.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-navy shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Full Real Specifications Table */}
          {!details ? (
            <div className="bg-studio-white border border-hairline p-6 text-xs text-slate-spec">
              Cargando tabla completa de especificaciones técnicas...
            </div>
          ) : (
            details.specs?.length > 0 && (
              <div className="rounded-2xl bg-studio-white border border-hairline overflow-hidden">
                <div className="px-4 sm:px-5 py-3 bg-navy text-studio-white flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold uppercase tracking-wide">
                    Especificaciones Técnicas Oficiales
                  </h3>
                  <span className="text-xs text-slate-200 tabular-nums">
                    {details.specs.length} parámetros
                  </span>
                </div>
                <dl className="divide-y divide-hairline">
                  {details.specs.map((row) => (
                    <div
                      key={row.label}
                      className="px-4 sm:px-5 py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-xs sm:text-sm"
                    >
                      <dt className="sm:col-span-5 font-semibold text-slate-spec">{row.label}</dt>
                      <dd className="sm:col-span-7 font-medium text-carbon tabular-nums">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )
          )}

          {/* Matched Official Instagram Accounts */}
          {linkedAccounts.length > 0 && (
            <div className="rounded-2xl bg-carbon text-studio-white p-4 sm:p-5 border border-studio-white/10 no-print">
              <h3 className="font-display text-lg font-bold uppercase tracking-wide flex items-center gap-2">
                <InstagramIcon className="w-4 h-4 text-amber-signal" />
                <span>Unidad de Negocio en Instagram</span>
              </h3>
              <p className="mt-1 text-xs text-slate-200">
                Mirá fotos reales, entregas y equipamiento de esta línea en nuestra cuenta oficial:
              </p>
              <div className="mt-3 space-y-2.5">
                {linkedAccounts.map((acc) => (
                  <a
                    key={acc.id}
                    href={acc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[48px] rounded-xl flex items-center justify-between gap-3 p-3 bg-studio-white/5 hover:bg-studio-white/10 border border-studio-white/15 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold text-studio-white">
                        {acc.handle}{' '}
                        <span className="font-sans text-xs font-normal text-slate-200">
                          — {acc.displayName}
                        </span>
                      </p>
                      <p className="text-xs text-slate-muted truncate mt-0.5">{acc.unitLabel}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-amber-signal shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Footer Reference */}
          <div className="pt-2 pb-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-spec">
            <span>
              Logística:{' '}
              <strong className="text-carbon">{COMPANY_INFO.shippingPromise}</strong> · Atención:{' '}
              <strong className="text-carbon tabular-nums">{COMPANY_INFO.landlineDisplay}</strong>
            </span>
            {details?.sourceUrl && (
              <a
                href={details.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="min-h-[44px] sm:min-h-[32px] inline-flex items-center gap-1 text-navy hover:text-cta-amber font-semibold"
              >
                <span>Referencia oficial</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
