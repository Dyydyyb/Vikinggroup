import { TrendingUp, Users, Anchor, PackageCheck, ArrowUpRight } from 'lucide-react';
import {
  MONTHLY_PERFORMANCE,
  REVENUE_BY_DIVISION,
  CHANNEL_CONVERSION,
  CATEGORY_VOLUME,
  SHIPPING_REGIONS,
  SHIPYARD_CAPACITY,
} from '../../data/erpData';
import {
  RevenueMarginChart,
  DivisionDonutChart,
  ChannelFunnelChart,
  CategoryBarChart,
  ProgressMetricList,
} from './ErpCharts';

export default function ErpDashboard({
  branch,
  leads,
  clients,
  inventory,
  shipyardOrders,
  onNavigateTab,
}) {
  const pipelineTotal = leads
    .filter((l) => l.stage !== 'Cerrado Ganado')
    .reduce((acc, l) => acc + l.estimatedUsd, 0);

  const criticalStockCount = inventory.filter(
    (item) => item.stockSaenzPena + item.stockCuyo <= item.minStock
  ).length;

  const totalUnitsInStock = inventory.reduce(
    (acc, item) => acc + item.stockSaenzPena + item.stockCuyo,
    0
  );

  const branchMultiplier = branch === 'Consolidado País' ? 1 : branch === 'Sáenz Peña · Central' ? 0.72 : 0.28;
  const ytdRevenue = Math.round(
    MONTHLY_PERFORMANCE.reduce((s, m) => s + m.revenue, 0) * branchMultiplier
  );

  const kpis = [
    {
      label: 'Facturación Anual Acumulada',
      value: `USD ${ytdRevenue.toLocaleString('es-AR')}k`,
      delta: '+18.4% vs año anterior',
      icon: TrendingUp,
      tab: 'operations',
    },
    {
      label: 'Pipeline CRM Activo',
      value: `USD ${Math.round(pipelineTotal / 1000)}k`,
      delta: `${leads.length} oportunidades · ${clients.length} clientes`,
      icon: Users,
      tab: 'crm',
    },
    {
      label: 'Astillero en Producción',
      value: `${shipyardOrders.length} Embarcaciones`,
      delta: 'Planta Pío Díaz 593, Sáenz Peña',
      icon: Anchor,
      tab: 'operations',
    },
    {
      label: 'Stock Catálogo (124 SKUs)',
      value: `${totalUnitsInStock} Unidades`,
      delta: `${criticalStockCount} modelos en stock crítico / a pedido`,
      icon: PackageCheck,
      tab: 'inventory',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              type="button"
              onClick={() => onNavigateTab(kpi.tab)}
              className="text-left p-5 rounded-2xl bg-studio-white border border-hairline hover:border-navy/50 shadow-xs hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="p-2.5 rounded-xl bg-navy text-amber-signal">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-spec group-hover:text-cta-amber transition-colors" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-spec">
                {kpi.label}
              </p>
              <p className="mt-1 font-display text-3xl font-extrabold text-carbon tabular-nums leading-none">
                {kpi.value}
              </p>
              <p className="mt-2 text-xs font-medium text-navy tabular-nums">{kpi.delta}</p>
            </button>
          );
        })}
      </div>

      {/* Row 1 Charts: 12-Month Revenue/Margin + Division Breakdown Donut */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-7 p-5 sm:p-6 rounded-2xl bg-studio-white border border-hairline">
          <div className="mb-4">
            <h2 className="font-display text-2xl font-extrabold uppercase text-carbon">
              Evolución Mensual: Facturación vs Margen Bruto
            </h2>
            <p className="text-xs text-slate-spec mt-0.5">
              Pasá el cursor sobre cada mes para inspeccionar unidades cerradas y margen neto ({branch}).
            </p>
          </div>
          <RevenueMarginChart data={MONTHLY_PERFORMANCE} />
        </div>

        <div className="xl:col-span-5 p-5 sm:p-6 rounded-2xl bg-studio-white border border-hairline">
          <div className="mb-4">
            <h2 className="font-display text-2xl font-extrabold uppercase text-carbon">
              Ingresos Desglosados por División
            </h2>
            <p className="text-xs text-slate-spec mt-0.5">
              Participación real de las 6 unidades de negocio en facturación anual (k USD).
            </p>
          </div>
          <DivisionDonutChart data={REVENUE_BY_DIVISION} />
        </div>
      </div>

      {/* Row 2 Charts: Category Volume Bars + 7-Instagram & WhatsApp Channel Conversion */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-6 p-5 sm:p-6 rounded-2xl bg-studio-white border border-hairline">
          <div className="mb-4">
            <h2 className="font-display text-2xl font-extrabold uppercase text-carbon">
              Volumen por Línea de Producto
            </h2>
            <p className="text-xs text-slate-spec mt-0.5">
              Facturación (k USD) y unidades vendidas desglosadas por familia técnica.
            </p>
          </div>
          <CategoryBarChart data={CATEGORY_VOLUME} />
        </div>

        <div className="xl:col-span-6 p-5 sm:p-6 rounded-2xl bg-studio-white border border-hairline">
          <div className="mb-4">
            <h2 className="font-display text-2xl font-extrabold uppercase text-carbon">
              Conversión CRM por Canal Oficial (IG / WhatsApp / B2B)
            </h2>
            <p className="text-xs text-slate-spec mt-0.5">
              Efectividad de cierre de leads provenientes de nuestras cuentas oficiales de Instagram y canal directo.
            </p>
          </div>
          <ChannelFunnelChart data={CHANNEL_CONVERSION} />
        </div>
      </div>

      {/* Row 3 Charts: Shipyard Capacity + 48h Regional Logistics */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-6 p-5 sm:p-6 rounded-2xl bg-studio-white border border-hairline">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase text-carbon">
                Ocupación Astilleros Viking (Sáenz Peña)
              </h2>
              <p className="text-xs text-slate-spec mt-0.5">
                Carga semanal por estación de fabricación de semirrígidos.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('operations')}
              className="min-h-[36px] px-3 rounded-lg bg-technical-white hover:bg-navy hover:text-studio-white border border-hairline text-xs font-bold uppercase tracking-wider text-navy transition-colors cursor-pointer"
            >
              Ver órdenes
            </button>
          </div>
          <ProgressMetricList
            items={SHIPYARD_CAPACITY.map((s) => ({
              ...s,
              labelDisplay: `${s.active}/${s.capacity} bahías (${s.pct}%)`,
            }))}
            labelKey="stage"
            valueKey="labelDisplay"
            pctKey="pct"
          />
        </div>

        <div className="xl:col-span-6 p-5 sm:p-6 rounded-2xl bg-studio-white border border-hairline">
          <div className="mb-4">
            <h2 className="font-display text-2xl font-extrabold uppercase text-carbon">
              Despachos Nacionales 48 hs por Región
            </h2>
            <p className="text-xs text-slate-spec mt-0.5">
              Distribución geográfica de envíos y tiempo promedio de entrega puerta a puerta.
            </p>
          </div>
          <ProgressMetricList
            items={SHIPPING_REGIONS.map((r) => ({
              ...r,
              labelDisplay: `${r.shipments} envíos · prom. ${r.avgHours}h`,
            }))}
            labelKey="region"
            valueKey="labelDisplay"
            pctKey="pct"
          />
        </div>
      </div>
    </div>
  );
}
