import { CATALOG_INDEX } from './catalogIndex';

// 12-Month Financial & Sales Performance (USD eq. / ARS index in thousands USD for clarity)
export const MONTHLY_PERFORMANCE = [
  { month: 'Ene', revenue: 184, margin: 46, units: 19, quotes: 64 },
  { month: 'Feb', revenue: 210, margin: 54, units: 22, quotes: 71 },
  { month: 'Mar', revenue: 245, margin: 63, units: 26, quotes: 85 },
  { month: 'Abr', revenue: 198, margin: 49, units: 21, quotes: 68 },
  { month: 'May', revenue: 232, margin: 59, units: 24, quotes: 79 },
  { month: 'Jun', revenue: 268, margin: 71, units: 28, quotes: 92 },
  { month: 'Jul', revenue: 294, margin: 78, units: 31, quotes: 98 },
  { month: 'Ago', revenue: 276, margin: 72, units: 29, quotes: 94 },
  { month: 'Sep', revenue: 318, margin: 85, units: 34, quotes: 112 },
  { month: 'Oct', revenue: 356, margin: 96, units: 38, quotes: 126 },
  { month: 'Nov', revenue: 389, margin: 105, units: 41, quotes: 138 },
  { month: 'Dic', revenue: 412, margin: 114, units: 44, quotes: 149 },
];

export const REVENUE_BY_DIVISION = [
  { id: 'Polaris', label: 'Polaris Off-Road', value: 1380, share: 38, color: '#C8102E' },
  { id: 'Mercury', label: 'Mercury Marine', value: 870, share: 24, color: '#0F294A' },
  { id: 'Generac', label: 'Generac Energía', value: 690, share: 19, color: '#B45309' },
  { id: 'Astilleros Viking', label: 'Astilleros Viking', value: 470, share: 13, color: '#0B0F14' },
  { id: 'Ecooter', label: 'Ecooter Eléctricas', value: 125, share: 3.5, color: '#475569' },
  { id: 'Kayaks', label: 'Kayaks Outdoor', value: 90, share: 2.5, color: '#163B68' },
];

export const CHANNEL_CONVERSION = [
  { channel: 'WhatsApp +54 9 11 6222-4131', leads: 184, won: 62, rate: 33.7, color: '#B45309' },
  { channel: '@semirrigidosviking', leads: 142, won: 44, rate: 31.0, color: '#0F294A' },
  { channel: '@viking.buenosaires', leads: 128, won: 39, rate: 30.5, color: '#C8102E' },
  { channel: '@vikingexperience.ar', leads: 116, won: 34, rate: 29.3, color: '#163B68' },
  { channel: 'Licitaciones B2B (Email)', leads: 58, won: 23, rate: 39.7, color: '#0B0F14' },
  { channel: '@astillerosviking / @viveargentina__', leads: 74, won: 19, rate: 25.7, color: '#475569' },
];

export const CATEGORY_VOLUME = [
  { category: 'Polaris RZR / General', units: 48, revenueK: 820 },
  { category: 'Polaris Ranger (B2B)', units: 36, revenueK: 560 },
  { category: 'Mercury 4T / Sea Pro', units: 64, revenueK: 590 },
  { category: 'Mercury Verado / Racing', units: 18, revenueK: 280 },
  { category: 'Generac Industriales', units: 24, revenueK: 490 },
  { category: 'Generac Inverters / Gas', units: 41, revenueK: 200 },
  { category: 'Semirrígidos Viking', units: 22, revenueK: 470 },
];

export const SHIPPING_REGIONS = [
  { region: 'AMBA & Prov. Buenos Aires', shipments: 148, avgHours: 18, pct: 44 },
  { region: 'Cuyo (Mendoza / San Juan)', shipments: 62, avgHours: 34, pct: 18 },
  { region: 'Litoral & Delta (ER / SF)', shipments: 54, avgHours: 26, pct: 16 },
  { region: 'Patagonia (NQN / RN / Chubut)', shipments: 42, avgHours: 44, pct: 12 },
  { region: 'Centro & NOA (CBA / TUC / SAL)', shipments: 34, avgHours: 40, pct: 10 },
];

export const SHIPYARD_CAPACITY = [
  { stage: 'Laminado Casco V Profunda', active: 4, capacity: 5, pct: 80 },
  { stage: 'Armado Tubulares Hypalon', active: 3, capacity: 4, pct: 75 },
  { stage: 'Montaje Motor Mercury & Consola', active: 5, capacity: 6, pct: 83 },
  { stage: 'Pruebas Hidrostáticas & Entrega', active: 2, capacity: 4, pct: 50 },
];

export const INITIAL_CLIENTS = [
  {
    id: 'CLI-101',
    name: 'Constructora Austral S.A.',
    contact: 'Ing. Carlos Méndez',
    type: 'B2B / Licitación',
    cuit: '30-71458920-4',
    city: 'Neuquén, Patagonia',
    phone: '+54 9 299 541-8820',
    email: 'cmendez@australingenieria.com.ar',
    channel: 'Email B2B',
    totalSpentUsd: 148500,
    balanceUsd: 0,
    unitsOwned: ['SG 240 (300 kVA)', 'RANGER CREW XP 1000 NORTHSTAR EDITION PREMIUM'],
    lastContact: 'Hace 2 días',
    status: 'Activo',
  },
  {
    id: 'CLI-102',
    name: 'Estancia Los Alamos Agro S.R.L.',
    contact: 'Martín Echeverría',
    type: 'B2B / Agro',
    cuit: '30-68912044-9',
    city: 'San Rafael, Mendoza',
    phone: '+54 9 261 482-1904',
    email: 'compras@estancialosalamos.com.ar',
    channel: '@viking.buenosaires',
    totalSpentUsd: 64200,
    balanceUsd: 8400,
    unitsOwned: ['RANGER CREW XD 1500 NORTHSTAR EDITION ULTIMATE', 'GUARDIAN 17 kVA'],
    lastContact: 'Hoy',
    status: 'Cuenta Corriente',
  },
  {
    id: 'CLI-103',
    name: 'Guardería Náutica Delta Sur',
    contact: 'Lucas Pereyra',
    type: 'B2B / Náutica',
    cuit: '30-70981234-1',
    city: 'Tigre, Buenos Aires',
    phone: '+54 9 11 5830-4412',
    email: 'operaciones@deltasur.com.ar',
    channel: '@semirrigidosviking',
    totalSpentUsd: 92400,
    balanceUsd: 0,
    unitsOwned: ['SEMIRRÍGIDO VIKING SERIE EXPEDICIÓN', '150 L/XL 4S SP', '90 ELPT 4S EFI'],
    lastContact: 'Ayer',
    status: 'Activo',
  },
  {
    id: 'CLI-104',
    name: 'Federico Álvarez',
    contact: 'Federico Álvarez',
    type: 'Particular / Off-Road',
    cuit: '20-34918273-5',
    city: 'Pinamar, Buenos Aires',
    phone: '+54 9 11 6401-2291',
    email: 'fede.alvarez@gmail.com',
    channel: '@vikingexperience.ar',
    totalSpentUsd: 43800,
    balanceUsd: 0,
    unitsOwned: ['RZR PRO R ULTIMATE'],
    lastContact: 'Hace 4 días',
    status: 'Activo',
  },
  {
    id: 'CLI-105',
    name: 'Prefectura / Cooperativa Pesquera Paraná',
    contact: 'Subof. Jorge Benítez',
    type: 'B2B / Licitación',
    cuit: '30-54678123-0',
    city: 'Rosario, Santa Fe',
    phone: '+54 9 341 612-7745',
    email: 'adquisiciones@coopparana.org.ar',
    channel: '@astillerosviking',
    totalSpentUsd: 78900,
    balanceUsd: 12000,
    unitsOwned: ['60 ELPT 4S SP', 'SEMIRRÍGIDO VIKING LÍNEA PREMIUM'],
    lastContact: 'Hace 1 día',
    status: 'Pendiente Entrega',
  },
  {
    id: 'CLI-106',
    name: 'Sofía Domínguez',
    contact: 'Sofía Domínguez',
    type: 'Particular / Outdoor',
    cuit: '27-38129450-8',
    city: 'Bariloche, Río Negro',
    phone: '+54 9 294 455-9012',
    email: 'sofia.dominguez@outlook.com',
    channel: '@viveargentina__',
    totalSpentUsd: 5400,
    balanceUsd: 0,
    unitsOwned: ['KAYAKS ATLANTIKAYAKS', 'GP 3000i'],
    lastContact: 'Hace 5 días',
    status: 'Activo',
  },
];

export const CRM_STAGES = [
  'Nuevo Lead',
  'Asesoramiento Técnico',
  'Cotización Enviada',
  'Negociación / Seña',
  'Cerrado Ganado',
];

export const INITIAL_LEADS = [
  {
    id: 'LEAD-401',
    clientName: 'Constructora Austral S.A.',
    contactPerson: 'Ing. Carlos Méndez',
    phone: '5492995418820',
    productName: 'SG 500 (500 kW / 729 kVA)',
    brand: 'Generac',
    sourceChannel: 'Licitaciones B2B (Email)',
    branch: 'Sáenz Peña · Central',
    estimatedUsd: 118000,
    stage: 'Cotización Enviada',
    priority: 'Alta',
    notes: 'Requiere pliego PDF, tablero TTA 800A y logística especial a Neuquén.',
    updatedAt: 'Hoy 09:15',
  },
  {
    id: 'LEAD-402',
    clientName: 'Tomás Villalba',
    contactPerson: 'Tomás Villalba',
    phone: '5491154228810',
    productName: 'SEMIRRÍGIDO VIKING SERIE EXPEDICIÓN + 150 L/XL 4S EFI',
    brand: 'Astilleros Viking',
    sourceChannel: '@semirrigidosviking',
    branch: 'Sáenz Peña · Central',
    estimatedUsd: 38500,
    stage: 'Negociación / Seña',
    priority: 'Alta',
    notes: 'Paquete completo con consola dark navy, ecosonda y tráiler.',
    updatedAt: 'Hoy 08:40',
  },
  {
    id: 'LEAD-403',
    clientName: 'Bodega Valle de Uco S.A.',
    contactPerson: 'Lic. Hernán Quiroga',
    phone: '5492615901122',
    productName: 'RANGER CREW XD 1500 NORTHSTAR EDITION ULTIMATE',
    brand: 'Polaris',
    sourceChannel: '@viking.buenosaires',
    branch: 'Cuyo · Mendoza',
    estimatedUsd: 52000,
    stage: 'Asesoramiento Técnico',
    priority: 'Alta',
    notes: 'Consulta por 2 unidades con cabina HVAC para viñedos de altura.',
    updatedAt: 'Ayer 17:30',
  },
  {
    id: 'LEAD-404',
    clientName: 'Matías Santoro',
    contactPerson: 'Matías Santoro',
    phone: '5491167893312',
    productName: 'RZR TURBO R ULTIMATE',
    brand: 'Polaris',
    sourceChannel: '@vikingexperience.ar',
    branch: 'Sáenz Peña · Central',
    estimatedUsd: 44500,
    stage: 'Nuevo Lead',
    priority: 'Media',
    notes: 'Llegó desde reel de DYNAMIX DV. Busca entrega inmediata.',
    updatedAt: 'Hoy 09:05',
  },
  {
    id: 'LEAD-405',
    clientName: 'Náutica Río Luján',
    contactPerson: 'Diego Ferraro',
    phone: '5491149982011',
    productName: 'VERADO 600 HP',
    brand: 'Mercury',
    sourceChannel: '@astillerosviking',
    branch: 'Sáenz Peña · Central',
    estimatedUsd: 89000,
    stage: 'Asesoramiento Técnico',
    priority: 'Alta',
    notes: 'Remotorización de crucero 38 pies. Enviado brochure PDF Verado.',
    updatedAt: 'Ayer 14:20',
  },
  {
    id: 'LEAD-406',
    clientName: 'Valeria Gómez',
    contactPerson: 'Valeria Gómez',
    phone: '5492235120988',
    productName: 'GP 3000i',
    brand: 'Generac',
    sourceChannel: '@vikinggroupargentina',
    branch: 'Sáenz Peña · Central',
    estimatedUsd: 1650,
    stage: 'Cerrado Ganado',
    priority: 'Baja',
    notes: 'Abonado por transferencia. Despacho a Mar del Plata en 48 hs.',
    updatedAt: 'Hace 2 días',
  },
  {
    id: 'LEAD-407',
    clientName: 'EcoMovilidad Palermo',
    contactPerson: 'Nicolás Paz',
    phone: '5491133447788',
    productName: 'ECOOTER E5',
    brand: 'Ecooter',
    sourceChannel: 'WhatsApp +54 9 11 6222-4131',
    branch: 'Sáenz Peña · Central',
    estimatedUsd: 4200,
    stage: 'Nuevo Lead',
    priority: 'Media',
    notes: 'Consulta por test ride y batería adicional.',
    updatedAt: 'Hoy 07:55',
  },
];

export const INITIAL_SHIPYARD_ORDERS = [
  {
    id: 'AST-2026-089',
    model: 'SEMIRRÍGIDO VIKING LÍNEA PREMIUM 7.8m',
    client: 'Guardería Náutica Delta Sur',
    engine: 'Twin Mercury 150 L/XL 4S EFI',
    stage: 'Montaje Motor Mercury & Consola',
    progress: 78,
    dueDate: '12 Dic',
    responsible: 'J. Morales',
  },
  {
    id: 'AST-2026-090',
    model: 'SEMIRRÍGIDO VIKING SERIE EXPEDICIÓN 6.5m',
    client: 'Prefectura / Coop. Pesquera Paraná',
    engine: 'Mercury Sea Pro 115 ELPT 4S SP',
    stage: 'Armado Tubulares Hypalon',
    progress: 52,
    dueDate: '19 Dic',
    responsible: 'M. Acuña',
  },
  {
    id: 'AST-2026-091',
    model: 'SEMIRRÍGIDO VIKING SERIE EXPEDICIÓN 5.8m',
    client: 'Tomás Villalba',
    engine: 'Mercury 90 ELPT 4S EFI',
    stage: 'Laminado Casco V Profunda',
    progress: 30,
    dueDate: '28 Dic',
    responsible: 'R. Gómez',
  },
  {
    id: 'AST-2026-087',
    model: 'SEMIRRÍGIDO VIKING LÍNEA PREMIUM 6.8m',
    client: 'Club Náutico San Isidro',
    engine: 'Mercury Verado 250 HP V8',
    stage: 'Pruebas Hidrostáticas & Entrega',
    progress: 95,
    dueDate: '05 Dic',
    responsible: 'J. Morales',
  },
];

export const INITIAL_SHIPMENTS = [
  {
    id: 'ENV-9041',
    destination: 'Mar del Plata, Buenos Aires',
    client: 'Valeria Gómez',
    items: 'Generac GP 3000i + Kit Aceite',
    carrier: 'Andreani Industrial 48h',
    etaHours: 18,
    status: 'En Tránsito',
  },
  {
    id: 'ENV-9040',
    destination: 'San Rafael, Mendoza',
    client: 'Estancia Los Alamos Agro S.R.L.',
    items: 'Repuestos Servicio 100h Polaris Ranger',
    carrier: 'Expreso Cuyo 48h',
    etaHours: 24,
    status: 'En Tránsito',
  },
  {
    id: 'ENV-9039',
    destination: 'Bariloche, Río Negro',
    client: 'Sofía Domínguez',
    items: '2x Kayaks Atlantikayaks + Remos + Chalecos',
    carrier: 'Vía Cargo Náutica',
    etaHours: 0,
    status: 'Entregado (42h)',
  },
  {
    id: 'ENV-9038',
    destination: 'Rosario, Santa Fe',
    client: 'Coop. Pesquera Paraná',
    items: 'Mercury 60 ELPT 4S SP + Hélice Inox',
    carrier: 'Logística Propia Viking',
    etaHours: 0,
    status: 'Entregado (19h)',
  },
];

// Build deterministic initial stock map across all 124 real catalog models
export function buildInitialInventory() {
  return CATALOG_INDEX.map((product, idx) => {
    const skuPrefix = product.brand.slice(0, 3).toUpperCase();
    const sku = `VG-${skuPrefix}-${String(1001 + idx)}`;
    // Deterministic realistic stock numbers
    const hash = (idx * 7 + product.name.length * 3) % 10;
    const stockSaenzPena =
      product.brand === 'Astilleros Viking'
        ? 2
        : product.featured
        ? (hash % 4) + 2
        : hash < 2
        ? 0
        : (hash % 5) + 1;
    const stockCuyo = product.brand === 'Polaris' ? (hash % 3) + 1 : hash % 2;
    const minStock = product.featured ? 2 : 1;

    return {
      id: product.id,
      sku,
      name: product.name,
      brand: product.brand,
      category: product.category,
      highlights: product.highlights || [],
      pdfUrl: product.pdfUrl,
      image: product.cardImage || product.image,
      imageFit: product.imageFit,
      stockSaenzPena,
      stockCuyo,
      minStock,
      warehouseStatus:
        product.brand === 'Astilleros Viking'
          ? 'A Pedido / Astillero'
          : stockSaenzPena + stockCuyo === 0
          ? 'Sin Stock (Importación)'
          : stockSaenzPena + stockCuyo <= minStock
          ? 'Stock Crítico'
          : 'Disponible',
    };
  });
}
