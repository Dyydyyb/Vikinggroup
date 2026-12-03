import { useState } from 'react';
import { MapPin, Phone, Mail, Truck, ArrowUpRight, Send } from 'lucide-react';
import { BRAND_LOGOS, COMPANY_INFO, buildWhatsAppUrl } from '../data/brandAssets';
import { INSTAGRAM_ACCOUNTS } from '../data/instagramAccounts';
import { InstagramIcon, WhatsAppIcon } from './Icons';

const DIVISION_OPTIONS = [
  'Polaris (RZR / Ranger / General / Sportsman / Youth)',
  'Mercury Marine (Motores Fuera de Borda)',
  'Astilleros Viking (Semirrígidos Fabricación Nacional)',
  'Generac (Inverters / Residenciales / Industriales hasta 729 kVA)',
  'Ecooter (Motocicletas Eléctricas)',
  'Kayaks Atlantikayaks & Accesorios Outdoor',
];

export default function ContactFooter({ onJumpToCatalog, hasCompareTray }) {
  const [name, setName] = useState('');
  const [division, setDivision] = useState(DIVISION_OPTIONS[0]);
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');

  const buildPayloadLines = () =>
    [
      'Hola Viking Group Argentina, quiero solicitar una cotización desde la web.',
      name.trim() ? `Nombre / Empresa: ${name.trim()}` : null,
      `Unidad de interés: ${division}`,
      city.trim() ? `Localidad / Provincia: ${city.trim()}` : null,
      notes.trim() ? `Consulta / Modelo / Pliego: ${notes.trim()}` : null,
    ].filter(Boolean);

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    window.open(buildWhatsAppUrl(buildPayloadLines().join('\n')), '_blank', 'noopener,noreferrer');
  };

  const handleCorporateEmail = () => {
    const subject = `Cotización oficial — ${division}`;
    const body = buildPayloadLines().join('\n');
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <footer
      id="contacto"
      className={`surface-dark bg-carbon text-studio-white border-t border-studio-white/10 scroll-mt-20 lg:scroll-mt-32 ${hasCompareTray ? 'pb-52 lg:pb-24' : ''
        }`}
    >
      {/* Main Contact & Quote Center */}
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Official Showroom & Shipyard Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.015em] text-studio-white leading-[0.98] text-balance">
                Comunicate con un Asesor Oficial
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed text-pretty">
                Atención directa de fábrica y concesionario para compras particulares, equipamiento náutico, flotas corporativas, licitaciones y envíos a todo el país.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={buildWhatsAppUrl(
                  'Hola Viking Group Argentina, quiero consultar sobre disponibilidad y cotización.'
                )}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-navy hover:bg-navy-hover border border-studio-white/15 transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5 text-amber-signal shrink-0 mt-1" />
                <div className="tabular-nums">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-signal">
                    WhatsApp Comercial Directo
                  </p>
                  <p className="font-display text-2xl font-bold text-studio-white mt-0.5">
                    {COMPANY_INFO.whatsappDisplay}
                  </p>
                </div>
              </a>

              <div className="p-4 rounded-2xl bg-carbon-elevated border border-studio-white/12 flex flex-col gap-1 text-sm">
                <a
                  href={COMPANY_INFO.landlineHref}
                  className="min-h-[44px] flex items-center gap-3 text-slate-200 hover:text-studio-white tabular-nums"
                >
                  <Phone className="w-4 h-4 text-amber-signal shrink-0" aria-hidden="true" />
                  <span>
                    Teléfono Astillero: <strong>{COMPANY_INFO.landlineDisplay}</strong>
                  </span>
                </a>
                <a
                  href={COMPANY_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[44px] flex items-center gap-3 text-slate-200 hover:text-studio-white"
                >
                  <MapPin className="w-4 h-4 text-amber-signal shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.address}</span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="min-h-[44px] flex items-center gap-3 text-slate-200 hover:text-studio-white"
                >
                  <Mail className="w-4 h-4 text-amber-signal shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
                <p className="min-h-[44px] flex items-center gap-3 text-slate-200">
                  <Truck className="w-4 h-4 text-amber-signal shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.shippingPromise} · Buenos Aires, Cuyo e Interior</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right: Direct WhatsApp + Corporate Email Quote Form */}
          <div className="lg:col-span-7 rounded-2xl bg-carbon-elevated border border-studio-white/15 p-6 sm:p-8">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-studio-white">
              Cotizador Rápido (WhatsApp o Email B2B)
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-200 text-pretty">
              Completá los datos clave y enviá tu consulta estructurada directo a nuestro equipo comercial por WhatsApp o correo técnico para licitaciones.
            </p>

            <form onSubmit={handleQuoteSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-200 mb-1.5"
                  >
                    Nombre y Apellido / Empresa <span className="text-amber-signal" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="quote-name"
                    name="fullName"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Martín Gómez / Constructora Sur"
                    className="w-full min-h-[44px] rounded-xl bg-carbon border border-studio-white/20 focus:border-amber-signal px-3.5 py-2.5 text-sm text-studio-white placeholder:text-slate-muted"
                  />
                </div>
                <div>
                  <label
                    htmlFor="quote-city"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-200 mb-1.5"
                  >
                    Localidad / Provincia
                  </label>
                  <input
                    id="quote-city"
                    name="city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ej. Tigre, Buenos Aires / Mendoza"
                    className="w-full min-h-[44px] rounded-xl bg-carbon border border-studio-white/20 focus:border-amber-signal px-3.5 py-2.5 text-sm text-studio-white placeholder:text-slate-muted"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-division"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-200 mb-1.5"
                >
                  Unidad de Negocio / Marca
                </label>
                <select
                  id="quote-division"
                  name="division"
                  value={division}
                  onChange={(e) => setDivision(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl bg-carbon border border-studio-white/20 focus:border-amber-signal px-3.5 py-2.5 text-sm text-studio-white"
                >
                  {DIVISION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-carbon text-studio-white">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-200 mb-1.5"
                >
                  Modelo o Requerimiento Técnico
                </label>
                <textarea
                  id="quote-notes"
                  name="notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej. Cotización Polaris RZR Pro R, Semirrígido + Mercury 115 HP 4T, o pliego Generac SG 240..."
                  className="w-full rounded-xl bg-carbon border border-studio-white/20 focus:border-amber-signal px-3.5 py-2.5 text-sm text-studio-white placeholder:text-slate-muted resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="min-h-[48px] rounded-xl inline-flex items-center justify-center gap-2.5 px-6 bg-cta-amber hover:bg-cta-amber-hover text-studio-white text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enviar por WhatsApp</span>
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleCorporateEmail}
                  className="min-h-[48px] rounded-xl inline-flex items-center justify-center gap-2 px-5 bg-navy hover:bg-navy-hover border border-studio-white/20 text-studio-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-amber-signal" aria-hidden="true" />
                  <span>Enviar por Email Corporativo</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Institutional Directory + All 7 Official Instagram Handles */}
      <div className="border-t border-studio-white/10 bg-carbon-footer">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-10 py-10 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 space-y-3">
            <img
              src={BRAND_LOGOS.vikingHeader}
              alt="Viking Group Argentina"
              width="123"
              height="36"
              decoding="async"
              className="h-9 w-auto object-contain brightness-0 invert"
            />
            <p className="text-xs text-slate-muted leading-relaxed max-w-sm text-pretty">
              Concesionario oficial Polaris y Mercury Marine, distribuidor autorizado Generac, Astilleros Viking (fabricación nacional de semirrígidos), Ecooter y Kayaks.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-base font-bold uppercase tracking-wider text-studio-white mb-2">
              Catálogo por División
            </h3>
            <ul className="space-y-1 text-xs text-slate-muted">
              {['Polaris', 'Mercury', 'Generac', 'Astilleros Viking', 'Ecooter', 'Kayaks'].map(
                (brand) => (
                  <li key={brand}>
                    <button
                      type="button"
                      onClick={() => onJumpToCatalog(brand)}
                      className="min-h-[44px] sm:min-h-[32px] w-full text-left flex items-center hover:text-studio-white transition-colors cursor-pointer"
                    >
                      {brand}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="md:col-span-5">
            <h3 className="font-display text-base font-bold uppercase tracking-wider text-studio-white mb-3 flex items-center gap-2">
              <InstagramIcon className="w-4 h-4 text-amber-signal" />
              <span>Las {INSTAGRAM_ACCOUNTS.length} Cuentas Oficiales de Instagram</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {INSTAGRAM_ACCOUNTS.map((acc) => (
                <a
                  key={acc.id}
                  href={acc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[44px] sm:min-h-[36px] rounded-lg inline-flex items-center justify-between gap-2 px-3 bg-studio-white/[0.04] hover:bg-studio-white/[0.1] border border-studio-white/12 text-slate-200 hover:text-studio-white transition-colors"
                >
                  <span className="font-medium truncate">{acc.handle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-amber-signal shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-studio-white/10">
          <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-muted">
            <p>© {new Date().getFullYear()} Viking Group Argentina · Astilleros Viking. Todos los derechos reservados.</p>
            <p className="tabular-nums">
              {COMPANY_INFO.address} · {COMPANY_INFO.whatsappDisplay}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
