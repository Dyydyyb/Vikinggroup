import { Truck, Anchor, ShieldCheck, PhoneCall } from 'lucide-react';
import { COMPANY_INFO, buildWhatsAppUrl } from '../data/brandAssets';

const TRUST_ITEMS = [
  {
    icon: Truck,
    title: 'Envíos a Todo el País (48 hs)',
    detail:
      'Logística asegurada a toda Argentina para repuestos, kayaks, equipamiento y coordinación de despacho para vehículos y grupos electrógenos.',
  },
  {
    icon: Anchor,
    title: 'Fabricación Nacional · Astilleros Viking',
    detail:
      'Más de 23 años construyendo semirrígidos de casco en V profunda en Pío Díaz 593, Sáenz Peña, Buenos Aires.',
  },
  {
    icon: ShieldCheck,
    title: 'Concesionario Oficial Polaris & Mercury',
    detail:
      'Distribución oficial, garantía de fábrica, servicio técnico especializado, brochures PDF y repuestos originales.',
  },
  {
    icon: PhoneCall,
    title: 'Atención Directa y Licitaciones',
    isContact: true,
  },
];

export default function TrustBar() {
  return (
    <section
      aria-labelledby="trust-bar-heading"
      className="bg-navy border-y border-studio-white/10 text-studio-white"
    >
      <h2 id="trust-bar-heading" className="sr-only">
        Respaldo institucional y canales de contacto directos
      </h2>
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-studio-white/15">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex items-start gap-3.5"
              >
                <div className="mt-0.5 p-2 rounded-lg bg-studio-white/10 border border-studio-white/15 text-amber-signal shrink-0">
                  <Icon className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg font-bold tracking-wide uppercase text-studio-white leading-tight text-balance">
                    {item.title}
                  </h3>
                  {item.isContact ? (
                    <div className="mt-2 text-xs text-slate-200 flex flex-col gap-1 tabular-nums">
                      <a
                        href={buildWhatsAppUrl(
                          'Hola Viking Group Argentina, necesito asesoramiento comercial.'
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="min-h-[44px] sm:min-h-[28px] flex items-center hover:text-studio-white underline-offset-4 hover:underline transition-colors"
                      >
                        WhatsApp: {COMPANY_INFO.whatsappDisplay}
                      </a>
                      <a
                        href={COMPANY_INFO.landlineHref}
                        className="min-h-[44px] sm:min-h-[28px] flex items-center hover:text-studio-white underline-offset-4 hover:underline transition-colors"
                      >
                        Astillero: {COMPANY_INFO.landlineDisplay}
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="min-h-[44px] sm:min-h-[28px] flex items-center hover:text-studio-white underline-offset-4 hover:underline transition-colors truncate"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  ) : (
                    <p className="mt-1.5 text-xs text-slate-200 leading-relaxed text-pretty">
                      {item.detail}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
