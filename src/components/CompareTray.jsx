import { X, Scale, Mail } from 'lucide-react';
import {
  buildMultiQuoteWhatsAppUrl,
  buildMultiQuoteEmailUrl,
} from '../data/brandAssets';
import { WhatsAppIcon } from './Icons';

export default function CompareTray({
  items,
  onRemove,
  onClear,
  onOpenCompare,
}) {
  if (!items.length) return null;

  return (
    <aside
      aria-label="Comparador y cotización múltiple"
      className="fixed bottom-0 inset-x-0 z-30 bg-carbon text-studio-white border-t-2 border-amber-signal shadow-2xl no-print"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-10 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Selected Models Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-signal shrink-0 mr-1 tabular-nums">
            <Scale className="w-4 h-4" aria-hidden="true" />
            <span>Selección ({items.length}/3):</span>
          </span>
          {items.map((item) => (
            <span
              key={item.id}
              className="shrink-0 rounded-lg inline-flex items-center gap-2 pl-2.5 pr-1 py-1 bg-carbon-elevated border border-studio-white/20 text-xs font-semibold text-studio-white"
            >
              <span className="max-w-[160px] truncate">{item.name}</span>
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                aria-label={`Quitar ${item.name} de la selección`}
                className="min-h-[44px] min-w-[44px] sm:min-h-[28px] sm:min-w-[28px] inline-flex items-center justify-center text-slate-300 hover:text-studio-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </span>
          ))}
        </div>

        {/* Multi-Model Actions */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {items.length >= 2 && (
            <button
              type="button"
              onClick={onOpenCompare}
              className="min-h-[44px] sm:min-h-[38px] rounded-lg inline-flex items-center gap-1.5 px-3.5 bg-navy hover:bg-navy-hover border border-studio-white/20 text-studio-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Scale className="w-3.5 h-3.5 text-amber-signal" aria-hidden="true" />
              <span>Comparar specs</span>
            </button>
          )}

          <a
            href={buildMultiQuoteEmailUrl(items)}
            className="min-h-[44px] sm:min-h-[38px] rounded-lg inline-flex items-center gap-1.5 px-3.5 bg-studio-white/10 hover:bg-studio-white/20 border border-studio-white/20 text-studio-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-amber-signal" aria-hidden="true" />
            <span>Email B2B</span>
          </a>

          <a
            href={buildMultiQuoteWhatsAppUrl(items)}
            target="_blank"
            rel="noreferrer"
            className="min-h-[44px] sm:min-h-[38px] rounded-lg inline-flex items-center gap-1.5 px-4 bg-cta-amber hover:bg-cta-amber-hover text-studio-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>Cotizar selección</span>
          </a>

          <button
            type="button"
            onClick={onClear}
            className="min-h-[44px] sm:min-h-[38px] px-2.5 text-xs font-semibold text-slate-300 hover:text-studio-white underline underline-offset-4 cursor-pointer"
          >
            Limpiar
          </button>
        </div>
      </div>
    </aside>
  );
}
