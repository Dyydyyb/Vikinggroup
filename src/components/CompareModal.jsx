import { useEffect, useState, useRef } from 'react';
import { X, FileDown, Mail } from 'lucide-react';
import {
  buildMultiQuoteWhatsAppUrl,
  buildMultiQuoteEmailUrl,
  buildProductWhatsAppUrl,
} from '../data/brandAssets';
import { WhatsAppIcon } from './Icons';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function CompareModal({ items, onClose, onRemove }) {
  const [detailsMap, setDetailsMap] = useState(null);
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    let active = true;
    import('../data/catalogDetails').then(({ CATALOG_DETAILS }) => {
      if (active) setDetailsMap(CATALOG_DETAILS);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    openerRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const raf = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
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
        if (!focusables.length) return;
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
  }, [onClose]);

  if (!items.length) return null;

  // Build unified spec keys across selected models
  const specLabels = [];
  if (detailsMap) {
    const seen = new Set();
    for (const item of items) {
      const specs = detailsMap[item.id]?.specs || [];
      for (const row of specs) {
        if (!seen.has(row.label)) {
          seen.add(row.label);
          specLabels.push(row.label);
        }
      }
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-carbon/80 backdrop-blur-[2px]"
      />

      <div
        ref={dialogRef}
        className="relative z-10 w-full max-w-5xl max-h-[90vh] rounded-2xl bg-technical-white text-carbon border border-slate-300 shadow-2xl flex flex-col overflow-hidden"
      >
        <div className="bg-carbon text-studio-white px-5 sm:px-6 py-4 flex items-center justify-between gap-4 border-b border-studio-white/10">
          <div>
            <h2
              id="compare-modal-title"
              className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight"
            >
              Comparador Técnico Viking ({items.length})
            </h2>
            <p className="text-xs text-slate-200 mt-0.5">
              Compará especificaciones lado a lado y solicitá una cotización conjunta por WhatsApp o email corporativo.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar comparador técnico"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center bg-studio-white/10 hover:bg-studio-white/20 text-studio-white cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-auto flex-1 p-4 sm:p-6">
          <table className="w-full text-left border-collapse min-w-[640px] rounded-xl overflow-hidden bg-studio-white border border-hairline">
            <thead>
              <tr className="border-b border-hairline align-top">
                <th scope="col" className="w-48 p-4 bg-technical-white text-xs font-bold uppercase tracking-wider text-slate-spec">
                  Parámetro
                </th>
                {items.map((item) => (
                  <th key={item.id} scope="col" className="p-4 border-l border-hairline">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-navy">
                          {item.brand} · {item.category}
                        </span>
                        <p className="font-display text-xl font-extrabold uppercase text-carbon leading-tight mt-0.5">
                          {item.name}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Quitar ${item.name}`}
                        className="min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[32px] inline-flex items-center justify-center text-slate-spec hover:text-carbon cursor-pointer"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="mt-3 aspect-[16/10] rounded-xl bg-technical-white border border-hairline overflow-hidden flex items-center justify-center">
                      <img
                        src={item.cardImage || item.image}
                        alt={item.name}
                        width="240"
                        height="150"
                        className={`w-full h-full ${item.imageFit === 'contain' ? 'object-contain p-2 bg-studio-white' : 'object-cover'
                          }`}
                      />
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.pdfUrl && (
                        <a
                          href={item.pdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="min-h-[44px] sm:min-h-[36px] rounded-lg inline-flex items-center gap-1 px-3 bg-navy text-studio-white text-xs font-bold uppercase tracking-wider"
                        >
                          <FileDown className="w-3.5 h-3.5 text-amber-signal" aria-hidden="true" />
                          <span>PDF</span>
                        </a>
                      )}
                      <a
                        href={buildProductWhatsAppUrl(item)}
                        target="_blank"
                        rel="noreferrer"
                        className="min-h-[44px] sm:min-h-[36px] rounded-lg inline-flex items-center gap-1 px-3 bg-cta-amber hover:bg-cta-amber-hover text-studio-white text-xs font-bold uppercase tracking-wider"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                        <span>Cotizar</span>
                      </a>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline text-xs sm:text-sm">
              <tr>
                <th scope="row" className="p-3.5 bg-technical-white font-semibold text-slate-spec">
                  Resumen clave
                </th>
                {items.map((item) => (
                  <td key={item.id} className="p-3.5 border-l border-hairline font-medium text-carbon tabular-nums">
                    {(item.highlights || []).join(' · ') || '—'}
                  </td>
                ))}
              </tr>
              {!detailsMap ? (
                <tr>
                  <td colSpan={items.length + 1} className="p-6 text-center text-slate-spec">
                    Cargando fichas técnicas completas...
                  </td>
                </tr>
              ) : (
                specLabels.slice(0, 18).map((label) => (
                  <tr key={label}>
                    <th scope="row" className="p-3.5 bg-technical-white font-semibold text-slate-spec">
                      {label}
                    </th>
                    {items.map((item) => {
                      const match = (detailsMap[item.id]?.specs || []).find(
                        (r) => r.label === label
                      );
                      return (
                        <td
                          key={item.id}
                          className="p-3.5 border-l border-hairline text-carbon tabular-nums"
                        >
                          {match ? match.value : '—'}
                        </td>
                      );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Joint Quote Conversion Footer */}
        <div className="px-5 sm:px-6 py-4 bg-carbon text-studio-white border-t border-studio-white/10 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-200">
            Solicitá presupuesto conjunto para estos {items.length} equipos (paquetes náuticos o flotas/licitaciones).
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={buildMultiQuoteEmailUrl(items)}
              className="min-h-[44px] rounded-xl inline-flex items-center gap-2 px-4 bg-studio-white/10 hover:bg-studio-white/20 border border-studio-white/20 text-studio-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <Mail className="w-4 h-4 text-amber-signal" aria-hidden="true" />
              <span>Cotizar por Email</span>
            </a>
            <a
              href={buildMultiQuoteWhatsAppUrl(items)}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] rounded-xl inline-flex items-center gap-2 px-5 bg-cta-amber hover:bg-cta-amber-hover text-studio-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Cotizar selección por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
