// Verified official brand assets, contact data, real machinery photography & conversion builders

export const COMPANY_INFO = {
  name: 'Viking Group Argentina',
  whatsappNumber: '5491162224131',
  whatsappDisplay: '+54 9 11 6222-4131',
  landlineDisplay: '(011) 4757-4131',
  landlineHref: 'tel:+541147574131',
  address: 'Pío Díaz 593, Sáenz Peña, Buenos Aires',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Pio+Diaz+593+Saenz+Pena+Buenos+Aires+Viking+Group',
  email: 'info@astillerosviking.com.ar',
  shippingPromise: 'Envíos a todo el país (48 hs)',
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl(product) {
  const msg = `Hola Viking Group Argentina, quiero cotizar el modelo ${product.brand} ${product.name} (${product.category}). ¿Podrían brindarme disponibilidad, condiciones y logística de entrega?`;
  return buildWhatsAppUrl(msg);
}

export function buildProductEmailUrl(product) {
  const subject = `Solicitud de cotización técnica / pliego — ${product.brand} ${product.name}`;
  const specsLine = (product.highlights || []).join(' · ');
  const body = [
    'Estimado equipo de Viking Group Argentina,',
    '',
    `Solicito cotización formal y ficha técnica oficial para el modelo: ${product.brand} ${product.name} (${product.category}).`,
    specsLine ? `Referencia técnica: ${specsLine}` : null,
    '',
    'Empresa / Solicitante:',
    'Localidad / Provincia:',
    'Cantidad / Observaciones de proyecto:',
  ]
    .filter((line) => line !== null)
    .join('\n');

  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildMultiQuoteWhatsAppUrl(items) {
  const lines = items.map((p, idx) => `${idx + 1}. ${p.brand} ${p.name} (${p.category})`);
  const msg = [
    'Hola Viking Group Argentina, quiero solicitar una cotización conjunta para los siguientes modelos:',
    ...lines,
    '¿Podrían brindarme disponibilidad, compatibilidad y condiciones comerciales?',
  ].join('\n');
  return buildWhatsAppUrl(msg);
}

export function buildMultiQuoteEmailUrl(items) {
  const names = items.map((p) => `${p.brand} ${p.name}`).join(' + ');
  const subject = `Cotización conjunta / licitación — ${names}`;
  const lines = items.map(
    (p, idx) =>
      `${idx + 1}. ${p.brand} ${p.name} (${p.category})${p.highlights?.length ? ` — ${p.highlights.join(' · ')}` : ''}`
  );
  const body = [
    'Estimado equipo comercial de Viking Group Argentina,',
    '',
    'Solicito cotización formal y documentación técnica para la siguiente selección de equipos:',
    ...lines,
    '',
    'Empresa / Contacto:',
    'Teléfono:',
    'Localidad / Provincia:',
  ].join('\n');

  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const BRAND_LOGOS = {
  vikingHeader: 'https://vikinggroup.ar/wp-content/uploads/2023/09/viking-group-lg.png',
  polarisWhite: 'https://vikinggroup.ar/wp-content/uploads/2023/10/viking-group-polaris-logo-white.png',
  mercuryWhite: 'https://vikinggroup.ar/wp-content/uploads/2023/10/viking-group-logo-mercury-white.png',
  generacWhite: 'https://vikinggroup.ar/wp-content/uploads/2023/10/viking-group-generac-logo-white.png',
  ecooterWhite: 'https://vikinggroup.ar/wp-content/uploads/2023/11/viking-group-ecooter-logo-blanco.png',
};

export const HERO_SLIDES = [
  {
    id: 'polaris',
    label: 'POLARIS OFF-ROAD',
    tagline: 'UTV RZR, Ranger, General & Sportsman',
    headline: 'POTENCIA OFF-ROAD Y NÁUTICA CON RESPALDO OFICIAL.',
    subcopy:
      'Catálogo completo de Polaris, motores fuera de borda Mercury, generadores Generac con brochures PDF y semirrígidos nacionales de Astilleros Viking.',
    image:
      'https://vikinggroup.ar/wp-content/uploads/2023/10/viking-group-polaris-multi-terreno-rzr-xp-4-sport-sl-1.jpg',
    brandFilter: 'Polaris',
  },
  {
    id: 'astillero',
    label: 'ASTILLEROS VIKING',
    tagline: 'Semirrígidos · Fabricación Nacional',
    headline: 'SEMIRRÍGIDOS DE ASTILLERO CON INGENIERÍA MARINA REAL.',
    subcopy:
      'Cascos de fibra en V profunda fabricados en Sáenz Peña, tubulares de alta prestación e integración llave en mano con motores Mercury.',
    image: '/images/semirrigido-viking-expedition.webp',
    brandFilter: 'Astilleros Viking',
  },
  {
    id: 'mercury',
    label: 'MERCURY MARINE',
    tagline: '4T · Sea Pro · Verado V12 · Racing',
    headline: 'PROPULSIÓN MARINA DE 3.3 HP A 600 HP V12.',
    subcopy:
      'Distribuidor oficial de toda la línea de motores fuera de borda Mercury Marine con fichas técnicas PDF, servicio oficial y envíos a todo el país.',
    image: 'https://vikinggroup.ar/wp-content/uploads/2023/10/viking-group-mercury-inicio-sl.jpg',
    brandFilter: 'Mercury',
  },
  {
    id: 'generac',
    label: 'GENERAC & ECOOTER',
    tagline: 'Inverters GP 3000i a 729 kVA · E5',
    headline: 'ENERGÍA INDUSTRIAL Y MOVILIDAD ELÉCTRICA.',
    subcopy:
      'Desde inverters portátiles GP 3000i hasta centrales trifásicas Generac para licitaciones (500 kW / 729 kVA) y motocicletas eléctricas Ecooter E5.',
    image: 'https://vikinggroup.ar/wp-content/uploads/2023/10/viking-group-generac-industriales-sl-1.jpg',
    brandFilter: 'Generac',
  },
];

// Asymmetric showroom bento (top 7+5, bottom balanced 4+4+4) with verified on-subject machinery imagery
export const DIVISION_BENTO = [
  {
    id: 'polaris',
    brand: 'Polaris',
    title: 'POLARIS OFF-ROAD',
    subtitle: 'RZR · Ranger · General · Sportsman · Youth',
    description:
      'Side-by-side de alto rendimiento hasta 225 HP, utilitarios NorthStar con cabina HVAC para flotas y cuatriciclos AWD.',
    image:
      'https://vikinggroup.ar/wp-content/uploads/2023/10/viking-group-polaris-general-xp-1000-ultimate-sl-1.jpg',
    logo: BRAND_LOGOS.polarisWhite,
    spanClass: 'lg:col-span-7 lg:row-span-2 min-h-[340px] lg:min-h-[470px]',
  },
  {
    id: 'astilleros',
    brand: 'Astilleros Viking',
    title: 'ASTILLEROS VIKING',
    subtitle: 'Semirrígidos · Fabricación Nacional',
    description:
      'Embarcaciones fabricadas en nuestra planta de Sáenz Peña, Buenos Aires. Líneas Expedición y Premium configurables.',
    image: '/images/semirrigido-viking-premium.webp',
    logo: null,
    spanClass: 'lg:col-span-5 min-h-[235px]',
  },
  {
    id: 'mercury',
    brand: 'Mercury',
    title: 'MERCURY MARINE',
    subtitle: '4T · Sea Pro · Verado V12 · 2T · Racing',
    description:
      'Fuerabordas recreativos, comerciales y de competición de 3.3 HP a 600 HP con fichas PDF y soporte técnico oficial.',
    image: 'https://vikinggroup.ar/wp-content/uploads/2023/09/viking-group-mercury-600hp.jpg',
    logo: BRAND_LOGOS.mercuryWhite,
    spanClass: 'lg:col-span-5 min-h-[235px]',
  },
  {
    id: 'generac',
    brand: 'Generac',
    title: 'GENERAC ENERGÍA',
    subtitle: 'Inverters GP 3000i · Guardian · Industriales',
    description:
      'Generadores portátiles silenciosos, residenciales automáticos a gas y centrales industriales trifásicas con brochure PDF.',
    image: 'https://vikinggroup.ar/wp-content/uploads/2023/10/viking-group-generac-industriales-sl-1.jpg',
    logo: BRAND_LOGOS.generacWhite,
    spanClass: 'lg:col-span-4 min-h-[260px]',
  },
  {
    id: 'ecooter',
    brand: 'Ecooter',
    title: 'ECOOTER ELÉCTRICAS',
    subtitle: 'Modelo E5 · Movilidad Urbana',
    description:
      'Motocicletas 100% eléctricas con batería extraíble, iluminación Full LED y conducción urbana silenciosa.',
    image: 'https://vikinggroup.ar/wp-content/uploads/2023/11/viking-group-ecooter-modelo-e5.jpg',
    logo: BRAND_LOGOS.ecooterWhite,
    spanClass: 'lg:col-span-4 min-h-[260px]',
  },
  {
    id: 'kayaks',
    brand: 'Kayaks',
    title: 'KAYAKS OUTDOOR',
    subtitle: 'Atlantikayaks · Travesía & Pesca',
    description:
      'Kayaks nacionales rotomoldeados, remos, chalecos salvavidas e indumentaria náutica con envíos a todo el país.',
    image: 'https://vikinggroup.ar/wp-content/uploads/2023/09/viking-group-atlantikayaks.jpg',
    logo: null,
    spanClass: 'lg:col-span-4 min-h-[260px]',
  },
];
