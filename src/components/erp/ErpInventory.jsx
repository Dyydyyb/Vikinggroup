import { useState } from 'react';
import { Search, Plus, Minus, FileDown } from 'lucide-react';

export default function ErpInventory({ inventory, onAdjustStock }) {
  const [query, setQuery] = useState('');
  const [brand, setBrand] = useState('Todas');
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [limit, setLimit] = useState(25);

  const filtered = inventory.filter((item) => {
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.sku.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    const matchBrand = brand === 'Todas' || item.brand === brand;
    const total = item.stockSaenzPena + item.stockCuyo;
    const matchStatus =
      statusFilter === 'Todos' ||
      (statusFilter === 'Critico' && total <= item.minStock) ||
      (statusFilter === 'Disponible' && total > item.minStock);
    return matchQ && matchBrand && matchStatus;
  });

  const visible = filtered.slice(0, limit);

  return (
    <div className="space-y-5">
      <div className="p-4 sm:p-5 rounded-2xl bg-studio-white border border-hairline flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-extrabold uppercase text-carbon">
            Inventario Maestro &amp; Depósitos ({filtered.length} / {inventory.length} SKUs reales)
          </h2>
          <p className="text-xs text-slate-spec">
            Stock sincronizado con el catálogo oficial de 124 modelos en Sáenz Peña (BA) y Cuyo (Mendoza).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-spec absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar SKU o modelo..."
              className="min-h-[40px] rounded-xl bg-technical-white border border-slate-300 pl-9 pr-3 text-xs text-carbon w-56"
            />
          </div>

          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="min-h-[40px] rounded-lg bg-technical-white border border-slate-300 px-3 text-xs font-semibold text-carbon"
          >
            <option value="Todas">Todas las marcas</option>
            <option value="Polaris">Polaris (45)</option>
            <option value="Mercury">Mercury (42)</option>
            <option value="Generac">Generac (33)</option>
            <option value="Astilleros Viking">Astilleros Viking (2)</option>
            <option value="Ecooter">Ecooter (1)</option>
            <option value="Kayaks">Kayaks (1)</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="min-h-[40px] rounded-lg bg-technical-white border border-slate-300 px-3 text-xs font-semibold text-carbon"
          >
            <option value="Todos">Todo estado</option>
            <option value="Disponible">Con stock</option>
            <option value="Critico">Stock crítico / 0</option>
          </select>
        </div>
      </div>

      <div className="rounded-2xl bg-studio-white border border-hairline overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[880px] text-sm">
          <thead>
            <tr className="bg-navy text-studio-white text-xs uppercase tracking-wider">
              <th className="py-3 px-4">SKU</th>
              <th className="py-3 px-4">Producto</th>
              <th className="py-3 px-4">Marca / Línea</th>
              <th className="py-3 px-4 text-center">Sáenz Peña (BA)</th>
              <th className="py-3 px-4 text-center">Cuyo (MZA)</th>
              <th className="py-3 px-4 text-center">Total</th>
              <th className="py-3 px-4">Estado</th>
              <th className="py-3 px-4 text-right">Ficha</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {visible.map((item) => {
              const total = item.stockSaenzPena + item.stockCuyo;
              const isCritical = total <= item.minStock;
              return (
                <tr key={item.id} className="hover:bg-technical-white">
                  <td className="py-3 px-4 font-mono text-xs text-slate-spec tabular-nums">
                    {item.sku}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className={`w-10 h-10 rounded-lg border border-hairline shrink-0 ${
                          item.imageFit === 'contain' ? 'object-contain bg-studio-white p-0.5' : 'object-cover'
                        }`}
                      />
                      <span className="font-semibold text-carbon">{item.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-spec">
                    <strong className="text-navy">{item.brand}</strong> · {item.category}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onAdjustStock(item.id, 'stockSaenzPena', -1)}
                        aria-label={`Restar stock Sáenz Peña de ${item.name}`}
                        className="w-7 h-7 rounded-md border border-hairline bg-studio-white hover:bg-technical-white inline-flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center font-bold tabular-nums">
                        {item.stockSaenzPena}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAdjustStock(item.id, 'stockSaenzPena', 1)}
                        aria-label={`Sumar stock Sáenz Peña de ${item.name}`}
                        className="w-7 h-7 rounded-md border border-hairline bg-studio-white hover:bg-technical-white inline-flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onAdjustStock(item.id, 'stockCuyo', -1)}
                        aria-label={`Restar stock Cuyo de ${item.name}`}
                        className="w-7 h-7 rounded-md border border-hairline bg-studio-white hover:bg-technical-white inline-flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center font-bold tabular-nums">{item.stockCuyo}</span>
                      <button
                        type="button"
                        onClick={() => onAdjustStock(item.id, 'stockCuyo', 1)}
                        aria-label={`Sumar stock Cuyo de ${item.name}`}
                        className="w-7 h-7 rounded-md border border-hairline bg-studio-white hover:bg-technical-white inline-flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center font-extrabold tabular-nums text-carbon">
                    {total}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        total === 0
                          ? 'bg-polaris-red/10 text-polaris-red'
                          : isCritical
                          ? 'bg-cta-amber/15 text-cta-amber'
                          : 'bg-navy/10 text-navy'
                      }`}
                    >
                      {total === 0 ? 'Sin Stock' : isCritical ? 'Crítico' : 'Disponible'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    {item.pdfUrl ? (
                      <a
                        href={item.pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-navy text-studio-white text-xs font-bold"
                      >
                        <FileDown className="w-3.5 h-3.5 text-amber-signal" />
                        <span>PDF</span>
                      </a>
                    ) : (
                      <span className="text-xs text-slate-spec">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filtered.length > visible.length && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setLimit((prev) => prev + 30)}
            className="min-h-[42px] px-6 rounded-xl bg-carbon hover:bg-navy text-studio-white text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            Mostrar más SKUs ({filtered.length - visible.length} restantes)
          </button>
        </div>
      )}
    </div>
  );
}
