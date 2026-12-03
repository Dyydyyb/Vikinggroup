import { useState } from 'react';
import { Plus, Search, X, Mail, MapPin } from 'lucide-react';
import { WhatsAppIcon } from '../Icons';

export default function ErpClients({ clients, onAddClient }) {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('Todos');
  const [selectedClient, setSelectedClient] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    name: '',
    contact: '',
    type: 'Particular / Náutica',
    cuit: '',
    city: '',
    phone: '',
    email: '',
  });

  const filtered = clients.filter((c) => {
    const matchesType = typeFilter === 'Todos' || c.type.includes(typeFilter);
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.contact.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.cuit.includes(q);
    return matchesType && matchesQuery;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onAddClient({
      id: `CLI-${Math.floor(200 + Math.random() * 700)}`,
      name: form.name.trim(),
      contact: form.contact.trim() || form.name.trim(),
      type: form.type,
      cuit: form.cuit.trim() || 'A confirmar',
      city: form.city.trim() || 'Buenos Aires',
      phone: form.phone.trim() || '+54 9 11 0000-0000',
      email: form.email.trim() || 'sin-email@cliente.com.ar',
      channel: 'Alta ERP',
      totalSpentUsd: 0,
      balanceUsd: 0,
      unitsOwned: [],
      lastContact: 'Hoy',
      status: 'Activo',
    });
    setForm({
      name: '',
      contact: '',
      type: 'Particular / Náutica',
      cuit: '',
      city: '',
      phone: '',
      email: '',
    });
    setShowModal(false);
  };

  return (
    <div className="space-y-5">
      {/* Header & Filters */}
      <div className="p-4 sm:p-5 rounded-2xl bg-studio-white border border-hairline flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-extrabold uppercase text-carbon">
            Cartera de Clientes ({filtered.length})
          </h2>
          <p className="text-xs text-slate-spec">
            Compradores particulares, cuentas B2B, flotas agro/industriales y licitaciones.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-spec absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar cliente, CUIT o ciudad..."
              className="min-h-[40px] rounded-xl bg-technical-white border border-slate-300 pl-9 pr-3 text-xs text-carbon w-60"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="min-h-[40px] rounded-lg bg-technical-white border border-slate-300 px-3 text-xs font-semibold text-carbon"
          >
            <option value="Todos">Todos los segmentos</option>
            <option value="B2B">Empresas B2B &amp; Licitaciones</option>
            <option value="Particular">Particulares</option>
          </select>

          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="min-h-[40px] rounded-lg inline-flex items-center gap-1.5 px-4 bg-cta-amber hover:bg-cta-amber-hover text-studio-white text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Nuevo Cliente</span>
          </button>
        </div>
      </div>

      {/* Clients Table */}
      <div className="rounded-2xl bg-studio-white border border-hairline overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[820px] text-sm">
          <thead>
            <tr className="bg-navy text-studio-white text-xs uppercase tracking-wider">
              <th className="py-3 px-4">Cliente / Razón Social</th>
              <th className="py-3 px-4">Segmento</th>
              <th className="py-3 px-4">Localidad</th>
              <th className="py-3 px-4">Equipos Adquiridos</th>
              <th className="py-3 px-4 text-right">Facturado</th>
              <th className="py-3 px-4 text-right">Saldo CC</th>
              <th className="py-3 px-4 text-right">Ficha</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {filtered.map((client) => (
              <tr key={client.id} className="hover:bg-technical-white">
                <td className="py-3 px-4">
                  <p className="font-semibold text-carbon">{client.name}</p>
                  <p className="text-xs text-slate-spec tabular-nums">
                    {client.contact} · CUIT {client.cuit}
                  </p>
                </td>
                <td className="py-3 px-4">
                  <span className="px-2.5 py-0.5 rounded-md bg-technical-white border border-hairline text-xs font-semibold text-navy">
                    {client.type}
                  </span>
                </td>
                <td className="py-3 px-4 text-xs text-slate-spec">{client.city}</td>
                <td className="py-3 px-4 text-xs text-carbon">
                  {client.unitsOwned.length > 0 ? client.unitsOwned.join(', ') : 'Prospecto sin compras'}
                </td>
                <td className="py-3 px-4 text-right font-bold tabular-nums text-carbon">
                  USD {client.totalSpentUsd.toLocaleString('es-AR')}
                </td>
                <td className="py-3 px-4 text-right font-bold tabular-nums">
                  <span className={client.balanceUsd > 0 ? 'text-cta-amber' : 'text-slate-spec'}>
                    USD {client.balanceUsd.toLocaleString('es-AR')}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => setSelectedClient(client)}
                    className="px-3 py-1.5 rounded-lg bg-studio-white hover:bg-navy hover:text-studio-white border border-slate-300 text-xs font-bold text-navy cursor-pointer transition-colors"
                  >
                    Ver ficha
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Client Detail Modal */}
      {selectedClient && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-carbon/75" onClick={() => setSelectedClient(null)} />
          <div className="relative z-10 w-full max-w-lg rounded-2xl bg-studio-white border border-hairline p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-navy">
                  {selectedClient.id} · {selectedClient.type}
                </span>
                <h3 className="font-display text-2xl font-extrabold uppercase text-carbon">
                  {selectedClient.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedClient(null)}
                className="p-2 rounded-lg text-slate-spec hover:text-carbon cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-technical-white border border-hairline space-y-2 text-xs text-carbon">
              <p>
                <strong>Contacto:</strong> {selectedClient.contact} · <strong>CUIT:</strong> {selectedClient.cuit}
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-navy" /> {selectedClient.city}
              </p>
              <p className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-navy" /> {selectedClient.email}
              </p>
              <p className="tabular-nums">
                <strong>Canal origen:</strong> {selectedClient.channel} · <strong>Último contacto:</strong>{' '}
                {selectedClient.lastContact}
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-spec mb-2">
                Flota / Unidades Adquiridas
              </p>
              <div className="flex flex-wrap gap-1.5">
                {selectedClient.unitsOwned.length > 0 ? (
                  selectedClient.unitsOwned.map((u) => (
                    <span
                      key={u}
                      className="px-2.5 py-1 rounded-lg bg-navy text-studio-white text-xs font-semibold"
                    >
                      {u}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-spec">Sin unidades registradas aún.</span>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-hairline flex items-center justify-between gap-3">
              <a
                href={`mailto:${selectedClient.email}`}
                className="min-h-[42px] rounded-xl inline-flex items-center gap-2 px-4 border border-slate-300 text-xs font-bold text-carbon hover:bg-technical-white"
              >
                <Mail className="w-4 h-4 text-navy" />
                <span>Enviar Email</span>
              </a>
              <a
                href={`https://wa.me/${selectedClient.phone.replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="min-h-[42px] rounded-xl inline-flex items-center gap-2 px-4 bg-cta-amber hover:bg-cta-amber-hover text-studio-white text-xs font-bold uppercase"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Directo</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* New Client Modal */}
      {showModal && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-carbon/75" onClick={() => setShowModal(false)} />
          <div className="relative z-10 w-full max-w-lg rounded-2xl bg-studio-white border border-hairline p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-extrabold uppercase text-carbon">
                Alta de Nuevo Cliente
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-2 rounded-lg text-slate-spec hover:text-carbon cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3 text-sm">
              <input
                required
                placeholder="Nombre o Razón Social *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3.5 text-carbon"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Persona de contacto"
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3.5 text-carbon"
                />
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 text-carbon"
                >
                  <option value="Particular / Náutica">Particular / Náutica</option>
                  <option value="Particular / Off-Road">Particular / Off-Road</option>
                  <option value="B2B / Agro">B2B / Agro</option>
                  <option value="B2B / Licitación">B2B / Licitación</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="CUIT / DNI"
                  value={form.cuit}
                  onChange={(e) => setForm({ ...form, cuit: e.target.value })}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3.5 text-carbon"
                />
                <input
                  placeholder="Ciudad / Provincia"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3.5 text-carbon"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Teléfono / WhatsApp"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3.5 text-carbon"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3.5 text-carbon"
                />
              </div>
              <button
                type="submit"
                className="w-full min-h-[44px] rounded-xl bg-cta-amber hover:bg-cta-amber-hover text-studio-white font-bold uppercase tracking-wider cursor-pointer"
              >
                Guardar Cliente
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
