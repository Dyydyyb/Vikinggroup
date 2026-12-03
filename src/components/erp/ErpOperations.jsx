import { Anchor, Truck, CheckCircle2 } from 'lucide-react';

export default function ErpOperations({
  shipyardOrders,
  shipments,
  onAdvanceOrder,
}) {
  return (
    <div className="space-y-6">
      {/* Astilleros Viking Production Orders */}
      <div className="p-5 sm:p-6 rounded-2xl bg-studio-white border border-hairline space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-navy text-amber-signal">
              <Anchor className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase text-carbon">
                Órdenes de Producción — Astilleros Viking
              </h2>
              <p className="text-xs text-slate-spec">
                Planta Pío Díaz 593, Sáenz Peña · Seguimiento de cascos, tubulares y motorización Mercury.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {shipyardOrders.map((order) => (
            <div
              key={order.id}
              className="p-4 rounded-xl bg-technical-white border border-hairline space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-bold text-navy">{order.id}</span>
                  <h3 className="font-display text-xl font-extrabold uppercase text-carbon leading-tight">
                    {order.model}
                  </h3>
                  <p className="text-xs text-slate-spec mt-0.5">
                    Cliente: <strong className="text-carbon">{order.client}</strong>
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-navy text-studio-white text-xs font-bold tabular-nums shrink-0">
                  {order.progress}%
                </span>
              </div>

              <div className="text-xs text-slate-spec space-y-1">
                <p>
                  Motorización: <strong className="text-carbon">{order.engine}</strong>
                </p>
                <p>
                  Etapa actual: <strong className="text-navy">{order.stage}</strong> · Entrega est.:{' '}
                  <strong>{order.dueDate}</strong> ({order.responsible})
                </p>
              </div>

              <div className="h-2.5 w-full rounded-full bg-studio-white border border-hairline overflow-hidden">
                <div
                  className="h-full rounded-full bg-cta-amber transition-all duration-300"
                  style={{ width: `${order.progress}%` }}
                />
              </div>

              {order.progress < 100 && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => onAdvanceOrder(order.id)}
                    className="min-h-[34px] px-3 rounded-lg bg-studio-white hover:bg-navy hover:text-studio-white border border-slate-300 text-xs font-bold text-navy cursor-pointer transition-colors"
                  >
                    Registrar avance (+15%)
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 48h National Logistics & Dispatch */}
      <div className="p-5 sm:p-6 rounded-2xl bg-studio-white border border-hairline space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-navy text-amber-signal">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-extrabold uppercase text-carbon">
              Logística &amp; Envíos Nacionales (48 hs)
            </h2>
            <p className="text-xs text-slate-spec">
              Despachos activos a todo el país con seguimiento operativo.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-hairline overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[720px] text-sm">
            <thead>
              <tr className="bg-navy text-studio-white text-xs uppercase tracking-wider">
                <th className="py-3 px-4">Remito</th>
                <th className="py-3 px-4">Destino</th>
                <th className="py-3 px-4">Cliente</th>
                <th className="py-3 px-4">Carga</th>
                <th className="py-3 px-4">Transporte</th>
                <th className="py-3 px-4">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {shipments.map((s) => (
                <tr key={s.id} className="hover:bg-technical-white">
                  <td className="py-3 px-4 font-mono text-xs font-bold text-navy">{s.id}</td>
                  <td className="py-3 px-4 text-xs font-semibold text-carbon">{s.destination}</td>
                  <td className="py-3 px-4 text-xs text-slate-spec">{s.client}</td>
                  <td className="py-3 px-4 text-xs text-carbon">{s.items}</td>
                  <td className="py-3 px-4 text-xs text-slate-spec">{s.carrier}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        s.status.includes('Entregado')
                          ? 'bg-navy/10 text-navy'
                          : 'bg-cta-amber/15 text-cta-amber'
                      }`}
                    >
                      {s.status.includes('Entregado') && <CheckCircle2 className="w-3.5 h-3.5" />}
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
