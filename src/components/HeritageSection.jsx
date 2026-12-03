import { Anchor, Compass, Award, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, buildWhatsAppUrl } from '../data/brandAssets';

const MILESTONES = [
  {
    icon: Anchor,
    title: 'Origen en Astilleros Viking (+23 Años)',
    body: 'Nacimos hace más de dos décadas con la creación de Astilleros Viking en Buenos Aires, fabricando semirrígidos de casco en V profunda y tubulares de máxima exigencia para ríos, lagos y mar argentino.',
  },
  {
    icon: Compass,
    title: 'Expansión Integral: Mercury, Polaris & Generac',
    body: 'Sumamos la representación oficial de motores fuera de borda Mercury, vehículos off-road Polaris (Buenos Aires y región de Cuyo), generadores Generac hasta 729 kVA, motocicletas eléctricas Ecooter y kayaks nacionales.',
  },
  {
    icon: Award,
    title: 'Asesoramiento Técnico & Logística en 48 hs',
    body: 'Un equipo de especialistas en náutica, powersports y energía acompaña operaciones particulares y licitaciones corporativas con soporte técnico, brochures PDF, repuestos originales y envíos a todo el país.',
  },
];

export default function HeritageSection({ onJumpToCatalog }) {
  return (
    <section
      id="nosotros"
      className="py-10 sm:py-16 lg:py-24 bg-technical-white border-t border-hairline scroll-mt-20 lg:scroll-mt-32"
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-start">
          {/* Left Editorial Narrative */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.015em] text-carbon leading-[0.98] text-balance">
              Más de 23 Años Construyendo Confianza en el Agua y Fuera de Ruta
            </h2>

            <p className="mt-3 sm:mt-5 text-sm sm:text-base text-slate-700 leading-relaxed text-pretty">
              Todo comenzó con la creación de <strong className="text-carbon">Astilleros Viking</strong> en Sáenz Peña, Buenos Aires. A lo largo de más de 23 años de evolución continua, ampliamos nuestra ingeniería más allá de los semirrígidos de fabricación nacional hasta convertirnos en un ecosistema integral para la navegación, el off-road y la generación energética en toda la Argentina.
            </p>

            <div className="mt-5 sm:mt-8 grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-4">
              {MILESTONES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`p-3.5 sm:p-5 rounded-2xl bg-studio-white border border-hairline flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4 ${
                      idx === 2 ? 'col-span-2 lg:col-span-1' : ''
                    }`}
                  >
                    <div className="p-2 sm:p-2.5 rounded-xl bg-navy text-amber-signal shrink-0">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base sm:text-xl font-bold uppercase tracking-tight text-carbon leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-slate-spec leading-relaxed line-clamp-3 sm:line-clamp-none text-pretty">
                        {item.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onJumpToCatalog('Astilleros Viking')}
                className="min-h-[44px] rounded-xl inline-flex items-center gap-2 px-5 py-3 bg-navy hover:bg-carbon text-studio-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <span>Conocer Semirrígidos Viking</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={buildWhatsAppUrl(
                  'Hola Astilleros Viking, quiero consultar por la fabricación de un semirrígido a medida.'
                )}
                target="_blank"
                rel="noreferrer"
                className="min-h-[44px] rounded-xl inline-flex items-center gap-2 px-5 py-3 bg-studio-white hover:bg-hairline/40 border border-slate-300 text-carbon text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
              >
                <span>Hablar con el Astillero</span>
              </a>
            </div>
          </div>

          {/* Right Editorial Photography Composition (real shipyard + real Polaris + real Mercury/Generac) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative overflow-hidden rounded-2xl bg-carbon border border-hairline aspect-[16/10]">
              <img
                src="/images/semirrigido-viking-expedition.webp"
                alt="Semirrígido Astilleros Viking navegando con motor fuera de borda Mercury"
                width="1280"
                height="714"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 p-5 text-studio-white"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,15,20,0) 0%, rgba(11,15,20,0.94) 100%)',
                }}
              >
                <p className="font-display text-xl font-bold uppercase tracking-wide">
                  Astilleros Viking · Planta Sáenz Peña, Buenos Aires
                </p>
                <p className="text-xs text-slate-200 mt-0.5 tabular-nums">
                  {COMPANY_INFO.address} · Tel: {COMPANY_INFO.landlineDisplay}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              <div className="relative overflow-hidden rounded-2xl bg-carbon border border-hairline aspect-[16/11]">
                <img
                  src="https://vikinggroup.ar/wp-content/uploads/2023/10/viking-group-polaris-rzr-pro-r-ultimate-galeria-1.jpg"
                  alt="Polaris RZR Pro R Ultimate en acción off-road"
                  width="640"
                  height="440"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 p-4 text-studio-white"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(11,15,20,0) 0%, rgba(11,15,20,0.92) 100%)',
                  }}
                >
                  <p className="font-display text-lg font-bold uppercase">
                    Concesionario Oficial Polaris
                  </p>
                  <p className="text-xs text-slate-200">Buenos Aires &amp; Región de Cuyo</p>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-carbon border border-hairline aspect-[16/11]">
                <img
                  src="https://vikinggroup.ar/wp-content/uploads/2023/09/viking-group-mercury-600hp.jpg"
                  alt="Motores fuera de borda Mercury Marine de alta potencia"
                  width="640"
                  height="440"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 p-4 text-studio-white"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(11,15,20,0) 0%, rgba(11,15,20,0.92) 100%)',
                  }}
                >
                  <p className="font-display text-lg font-bold uppercase">
                    Mercury Marine &amp; Generac
                  </p>
                  <p className="text-xs text-slate-200">
                    Propulsión náutica y respaldo industrial
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
