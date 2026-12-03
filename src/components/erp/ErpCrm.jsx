import { useState } from 'react';
import { Plus, ChevronRight, X } from 'lucide-react';
import { CRM_STAGES } from '../../data/erpData';
import { buildWhatsAppUrl } from '../../data/brandAssets';
import { WhatsAppIcon } from '../Icons';

const CHANNELS = [
  'WhatsApp +54 9 11 6222-4131',
  '@semirrigidosviking',
  '@viking.buenosaires',
  '@vikingexperience.ar',
  '@astillerosviking',
  'Licitaciones B2B (Email)',
  '@vikinggroupargentina',
];

export default function ErpCrm({ leads, onMoveStage, onAddLead }) {
  const [view, setView] = useState('kanban');
  const [brandFilter, setBrandFilter] = useState('Todas');
  const [showNewModal, setShowNewModal] = useState(false);

  const [form, setForm] = useState({
    clientName: '',
    contactPerson: '',
    phone: '54911',
    productName: '',
    brand: 'Polaris',
    sourceChannel: CHANNELS[0],
    estimatedUsd: '25000',
    notes: '',
  });

  const filteredLeads =
    brandFilter === 'Todas' ? leads : leads.filter((l) => l.brand === brandFilter);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.clientName.trim() || !form.productName.trim()) return;
    onAddLead({
      id: `LEAD-${Math.floor(500 + Math.random() * 400)}`,
      clientName: form.clientName.trim(),
      contactPerson: form.contactPerson.trim() || form.clientName.trim(),
      phone: form.phone.replace(/\D/g, '') || '5491162224131',
      productName: form.productName.trim(),
      brand: form.brand,
      sourceChannel: form.sourceChannel,
      branch: 'Sáenz Peña · Central',
      estimatedUsd: Number(form.estimatedUsd) || 0,
      stage: 'Nuevo Lead',
      priority: 'Media',
      notes: form.notes.trim() || 'Consulta registrada manualmente desde ERP.',
      updatedAt: 'Recién',
    });
    setForm({
      clientName: '',
      contactPerson: '',
      phone: '54911',
      productName: '',
      brand: 'Polaris',
      sourceChannel: CHANNELS[0],
      estimatedUsd: '25000',
      notes: '',
    });
    setShowNewModal(false);
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-studio-white border border-hairline flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-extrabold uppercase text-carbon">
            CRM Comercial &amp; Pipeline ({filteredLeads.length} oportunidades)
          </h2>
          <p className="text-xs text-slate-spec">
            Seguimiento de leads por canal de Instagram, WhatsApp y licitaciones B2B.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filtrar pipeline por marca"
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value)}
            className="min-h-[40px] rounded-lg bg-technical-white border border-slate-300 px-3 text-xs font-semibold text-carbon"
          >
            <option value="Todas">Todas las marcas</option>
            <option value="Polaris">Polaris</option>
            <option value="Mercury">Mercury</option>
            <option value="Generac">Generac</option>
            <option value="Astilleros Viking">Astilleros Viking</option>
            <option value="Ecooter">Ecooter</option>
          </select>

          <div className="inline-flex rounded-lg overflow-hidden border border-slate-300">
            <button
              type="button"
              onClick={() => setView('kanban')}
              className={`min-h-[40px] px-3 text-xs font-bold uppercase cursor-pointer ${
                view === 'kanban' ? 'bg-carbon text-studio-white' : 'bg-studio-white text-slate-spec'
              }`}
            >
              Kanban
            </button>
            <button
              type="button"
              onClick={() => setView('table')}
              className={`min-h-[40px] px-3 text-xs font-bold uppercase border-l border-slate-300 cursor-pointer ${
                view === 'table' ? 'bg-carbon text-studio-white' : 'bg-studio-white text-slate-spec'
              }`}
            >
              Lista
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowNewModal(true)}
            className="min-h-[40px] rounded-lg inline-flex items-center gap-1.5 px-4 bg-cta-amber hover:bg-cta-amber-hover text-studio-white text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Nuevo Lead</span>
          </button>
        </div>
      </div>

      {/* Kanban Pipeline */}
      {view === 'kanban' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 items-start">
          {CRM_STAGES.map((stage, sIdx) => {
            const items = filteredLeads.filter((l) => l.stage === stage);
            const stageTotal = items.reduce((s, l) => s + l.estimatedUsd, 0);
            return (
              <div
                key={stage}
                className="rounded-2xl bg-studio-white border border-hairline p-3.5 space-y-3"
              >
                <div className="pb-2.5 border-b border-hairline flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold uppercase text-carbon">
                      {stage}
                    </h3>
                    <p className="text-xs text-slate-spec tabular-nums">
                      USD {stageTotal.toLocaleString('es-AR')}
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-navy text-studio-white text-xs font-bold tabular-nums">
                    {items.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {items.map((lead) => (
                    <div
                      key={lead.id}
                      className="p-3 rounded-xl bg-technical-white border border-hairline space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-carbon text-studio-white text-xs font-bold uppercase">
                          {lead.brand}
                        </span>
                        <span className="text-xs font-bold text-navy tabular-nums">
                          USD {lead.estimatedUsd.toLocaleString('es-AR')}
                        </span>
                      </div>
                      <p className="font-display text-lg font-bold text-carbon leading-tight">
                        {lead.clientName}
                      </p>
                      <p className="text-xs font-semibold text-navy line-clamp-2">
                        {lead.productName}
                      </p>
                      <p className="text-xs text-slate-spec">{lead.sourceChannel}</p>

                      <div className="pt-2 border-t border-hairline flex items-center justify-between gap-1.5">
                        <a
                          href={`https://wa.me/${lead.phone}?text=${encodeURIComponent(
                            `Hola ${lead.contactPerson}, te contactamos de Viking Group Argentina por tu consulta sobre ${lead.productName}.`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="min-h-[32px] rounded-lg inline-flex items-center gap-1 px-2.5 bg-cta-amber hover:bg-cta-amber-hover text-studio-white text-xs font-bold"
                        >
                          <WhatsAppIcon className="w-3 h-3" />
                          <span>WhatsApp</span>
                        </a>
                        {sIdx < CRM_STAGES.length - 1 && (
                          <button
                            type="button"
                            onClick={() => onMoveStage(lead.id, CRM_STAGES[sIdx + 1])}
                            className="min-h-[32px] rounded-lg inline-flex items-center gap-1 px-2.5 bg-studio-white hover:bg-navy hover:text-studio-white border border-hairline text-xs font-semibold text-navy cursor-pointer transition-colors"
                          >
                            <span>Avanzar</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  {items.length === 0 && (
                    <p className="py-6 text-center text-xs text-slate-spec">Sin oportunidades</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl bg-studio-white border border-hairline overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[780px] text-sm">
            <thead>
              <tr className="bg-navy text-studio-white text-xs uppercase tracking-wider">
                <th className="py-3 px-4">Cliente / Empresa</th>
                <th className="py-3 px-4">Modelo</th>
                <th className="py-3 px-4">Canal Origen</th>
                <th className="py-3 px-4">Etapa</th>
                <th className="py-3 px-4 text-right">Estimado</th>
                <th className="py-3 px-4 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-technical-white">
                  <td className="py-3 px-4">
                    <p className="font-semibold text-carbon">{lead.clientName}</p>
                    <p className="text-xs text-slate-spec">{lead.contactPerson}</p>
                  </td>
                  <td className="py-3 px-4 text-xs font-medium text-navy">{lead.productName}</td>
                  <td className="py-3 px-4 text-xs text-slate-spec">{lead.sourceChannel}</td>
                  <td className="py-3 px-4">
                    <select
                      aria-label={`Cambiar etapa de ${lead.clientName}`}
                      value={lead.stage}
                      onChange={(e) => onMoveStage(lead.id, e.target.value)}
                      className="rounded-lg border border-hairline bg-studio-white px-2.5 py-1.5 text-xs font-semibold text-carbon"
                    >
                      {CRM_STAGES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3 px-4 text-right font-bold tabular-nums text-carbon">
                    USD {lead.estimatedUsd.toLocaleString('es-AR')}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <a
                      href={buildWhatsAppUrl(
                        `Hola ${lead.contactPerson}, seguimiento comercial Viking Group por ${lead.productName}.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cta-amber text-studio-white text-xs font-bold"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>Contactar</span>
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* New Lead Modal */}
      {showNewModal && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-carbon/75" onClick={() => setShowNewModal(false)} />
          <div className="relative z-10 w-full max-w-lg rounded-2xl bg-studio-white border border-hairline p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-extrabold uppercase text-carbon">
                Registrar Nuevo Lead
              </h3>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="p-2 rounded-lg text-slate-spec hover:text-carbon cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-3 text-sm">
              <input
                required
                placeholder="Cliente o Empresa *"
                value={form.clientName}
                onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3.5 text-carbon"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Teléfono WhatsApp"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3.5 text-carbon"
                />
                <input
                  type="number"
                  placeholder="Monto estimado (USD)"
                  value={form.estimatedUsd}
                  onChange={(e) => setForm({ ...form, estimatedUsd: e.target.value })}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3.5 text-carbon"
                />
              </div>
              <input
                required
                placeholder="Modelo o producto de interés *"
                value={form.productName}
                onChange={(e) => setForm({ ...form, productName: e.target.value })}
                className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3.5 text-carbon"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 text-carbon"
                >
                  <option value="Polaris">Polaris</option>
                  <option value="Mercury">Mercury</option>
                  <option value="Generac">Generac</option>
                  <option value="Astilleros Viking">Astilleros Viking</option>
                  <option value="Ecooter">Ecooter</option>
                  <option value="Kayaks">Kayaks</option>
                </select>
                <select
                  value={form.sourceChannel}
                  onChange={(e) => setForm({ ...form, sourceChannel: e.target.value })}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 text-carbon"
                >
                  {CHANNELS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                rows={2}
                placeholder="Notas comerciales o requerimientos técnicos"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full rounded-xl border border-slate-300 p-3 text-carbon"
              />
              <button
                type="submit"
                className="w-full min-h-[44px] rounded-xl bg-cta-amber hover:bg-cta-amber-hover text-studio-white font-bold uppercase tracking-wider cursor-pointer"
              >
                Guardar Lead en Pipeline
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
