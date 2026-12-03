import { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Kanban,
  Users,
  Package,
  Anchor,
  ArrowLeft,
  RotateCcw,
  Menu,
  X,
} from 'lucide-react';
import { BRAND_LOGOS } from '../../data/brandAssets';
import {
  INITIAL_CLIENTS,
  INITIAL_LEADS,
  INITIAL_SHIPYARD_ORDERS,
  INITIAL_SHIPMENTS,
  buildInitialInventory,
} from '../../data/erpData';
import ErpDashboard from './ErpDashboard';
import ErpCrm from './ErpCrm';
import ErpClients from './ErpClients';
import ErpInventory from './ErpInventory';
import ErpOperations from './ErpOperations';

const STORAGE_KEY = 'viking_erp_state_v1';

const ERP_TABS = [
  { id: 'dashboard', label: 'Dashboard & Gráficos', icon: LayoutDashboard },
  { id: 'crm', label: 'CRM & Pipeline', icon: Kanban },
  { id: 'clients', label: 'Clientes', icon: Users },
  { id: 'inventory', label: 'Inventario (124 SKUs)', icon: Package },
  { id: 'operations', label: 'Astillero & Logística', icon: Anchor },
];

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.clients && parsed.leads && parsed.inventory) return parsed;
    }
  } catch {
    // ignore corrupted storage
  }
  return {
    clients: INITIAL_CLIENTS,
    leads: INITIAL_LEADS,
    inventory: buildInitialInventory(),
    shipyardOrders: INITIAL_SHIPYARD_ORDERS,
    shipments: INITIAL_SHIPMENTS,
  };
}

export default function ErpShell({ onExitErp }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [branch, setBranch] = useState('Consolidado País');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [state, setState] = useState(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const handleMoveStage = (leadId, newStage) => {
    setState((prev) => ({
      ...prev,
      leads: prev.leads.map((l) =>
        l.id === leadId ? { ...l, stage: newStage, updatedAt: 'Actualizado ahora' } : l
      ),
    }));
  };

  const handleAddLead = (lead) => {
    setState((prev) => ({
      ...prev,
      leads: [lead, ...prev.leads],
    }));
  };

  const handleAddClient = (client) => {
    setState((prev) => ({
      ...prev,
      clients: [client, ...prev.clients],
    }));
  };

  const handleAdjustStock = (productId, field, delta) => {
    setState((prev) => ({
      ...prev,
      inventory: prev.inventory.map((item) =>
        item.id === productId
          ? { ...item, [field]: Math.max(0, (item[field] || 0) + delta) }
          : item
      ),
    }));
  };

  const handleAdvanceOrder = (orderId) => {
    setState((prev) => ({
      ...prev,
      shipyardOrders: prev.shipyardOrders.map((o) =>
        o.id === orderId ? { ...o, progress: Math.min(100, o.progress + 15) } : o
      ),
    }));
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      clients: INITIAL_CLIENTS,
      leads: INITIAL_LEADS,
      inventory: buildInitialInventory(),
      shipyardOrders: INITIAL_SHIPYARD_ORDERS,
      shipments: INITIAL_SHIPMENTS,
    });
  };

  return (
    <div className="min-h-screen flex bg-technical-white text-carbon">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-68 lg:flex-col bg-carbon text-studio-white border-r border-studio-white/10 shrink-0">
        <div className="p-5 border-b border-studio-white/10">
          <img
            src={BRAND_LOGOS.vikingHeader}
            alt="Viking Group ERP"
            className="h-8 w-auto object-contain brightness-0 invert"
          />
          <p className="mt-2 text-xs font-bold uppercase tracking-wider text-amber-signal">
            ERP Gestión &amp; CRM Oficial
          </p>
        </div>

        <nav aria-label="Módulos ERP" className="flex-1 p-3 space-y-1">
          {ERP_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full min-h-[44px] rounded-xl px-3.5 flex items-center gap-3 text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-navy text-studio-white border border-amber-signal/60'
                    : 'text-slate-300 hover:bg-studio-white/5 hover:text-studio-white'
                }`}
              >
                <Icon className="w-4 h-4 text-amber-signal shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-studio-white/10 space-y-2">
          <button
            type="button"
            onClick={handleResetDemo}
            className="w-full min-h-[40px] rounded-xl px-3 flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-studio-white hover:bg-studio-white/5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restablecer datos demo</span>
          </button>
          <button
            type="button"
            onClick={onExitErp}
            className="w-full min-h-[44px] rounded-xl px-3.5 bg-cta-amber hover:bg-cta-amber-hover text-studio-white flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a la Web</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top ERP Bar */}
        <header className="sticky top-0 z-30 bg-studio-white border-b border-hairline px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menú ERP"
              className="lg:hidden min-h-[44px] min-w-[44px] rounded-xl border border-hairline inline-flex items-center justify-center text-carbon"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <h1 className="font-display text-2xl font-extrabold uppercase text-carbon truncate">
              {ERP_TABS.find((t) => t.id === activeTab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <select
              aria-label="Seleccionar sede operativa"
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="min-h-[40px] rounded-xl bg-technical-white border border-slate-300 px-3 text-xs font-semibold text-carbon"
            >
              <option value="Consolidado País">Consolidado País</option>
              <option value="Sáenz Peña · Central">Sáenz Peña · Astillero Central</option>
              <option value="Cuyo · Mendoza">Cuyo · Mendoza</option>
            </select>

            <button
              type="button"
              onClick={onExitErp}
              className="lg:hidden min-h-[40px] rounded-xl px-3 bg-navy text-studio-white text-xs font-bold uppercase cursor-pointer"
            >
              Web
            </button>
          </div>
        </header>

        {/* Mobile ERP Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-carbon text-studio-white p-3 space-y-1 border-b border-studio-white/10">
            {ERP_TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full min-h-[44px] rounded-xl px-3 flex items-center gap-3 text-sm font-semibold ${
                    activeTab === tab.id ? 'bg-navy text-studio-white' : 'text-slate-300'
                  }`}
                >
                  <Icon className="w-4 h-4 text-amber-signal" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Module Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          {activeTab === 'dashboard' && (
            <ErpDashboard
              branch={branch}
              leads={state.leads}
              clients={state.clients}
              inventory={state.inventory}
              shipyardOrders={state.shipyardOrders}
              onNavigateTab={setActiveTab}
            />
          )}
          {activeTab === 'crm' && (
            <ErpCrm
              leads={state.leads}
              onMoveStage={handleMoveStage}
              onAddLead={handleAddLead}
            />
          )}
          {activeTab === 'clients' && (
            <ErpClients clients={state.clients} onAddClient={handleAddClient} />
          )}
          {activeTab === 'inventory' && (
            <ErpInventory inventory={state.inventory} onAdjustStock={handleAdjustStock} />
          )}
          {activeTab === 'operations' && (
            <ErpOperations
              shipyardOrders={state.shipyardOrders}
              shipments={state.shipments}
              onAdvanceOrder={handleAdvanceOrder}
            />
          )}
        </main>
      </div>
    </div>
  );
}
