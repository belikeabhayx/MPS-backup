import { MenuItem } from "./client-nav-menu";
import { aboutUsMapping, contactUsMapping, cartMapping, checkoutMapping, myAccountMapping, signUpMapping, blogsMapping, legalPageMapping } from "@/lib/i18n-utils";

// Category path mappings for each language
const categoryPathMappings: Record<string, string> = {
    en: '/product-category',
    nl: '/nl/product-categorie',
    de: '/de/produkt-kategorie',
    es: '/es/categoria-producto',
};

// Paths that have their own locale-specific translated slugs
// (no generic /${lang}${path} prefix — they are fully mapped)
const translatedPathMaps: Array<Record<string, string>> = [
    aboutUsMapping,
    contactUsMapping,
    cartMapping,
    checkoutMapping,
    myAccountMapping,
    signUpMapping,
    blogsMapping,
    legalPageMapping,
];

// Helper to build localized href
function getLocalizedHref(path: string, lang: string): string {
    const basePath = categoryPathMappings[lang] || categoryPathMappings.en;
    // Replace /product-category with localized path
    if (path.startsWith('/product-category')) {
        return path.replace('/product-category', basePath);
    }
    // Check if this path has a fully-translated slug (e.g. /about-us → /de/ueber-uns)
    for (const map of translatedPathMaps) {
        if (map['en'] === path) {
            return map[lang] ?? map['en'];
        }
    }
    // For non-category paths, add lang prefix if not default (en)
    if (lang !== 'en' && path.startsWith('/')) {
        // Don't double-prefix if already has lang
        const langPrefixes = ['/nl/', '/de/', '/es/'];
        const hasLangPrefix = langPrefixes.some(prefix => path.startsWith(prefix));
        if (!hasLangPrefix && !path.startsWith(`/${lang}/`)) {
            return `/${lang}${path}`;
        }
    }
    return path;
}

// Static menu structure with translation keys
const staticMenuStructure = {
    home: { key: 'home', href: '/' },
    allProducts: { key: 'all-products', href: '/product-category' },
    aroundTheEngine: {
        key: 'around-the-engine',
        href: '/product-category/around-the-engine',
        items: {
            hosesAndFittings: {
                key: 'hoses-and-fittings',
                href: '/product-category/around-the-engine/hoses-and-fittings',
                items: {
                    exhaustSystem: {
                        key: 'exhaust-system',
                        href: '/product-category/around-the-engine/hoses-and-fittings/exhaust-systems-hoses-and-fittings',
                        items: {
                            exhaustHoses: { key: 'exhaust-hoses', href: '/product-category/around-the-engine/hoses-and-fittings/exhaust-systems-hoses-and-fittings/exhaust-hoses' },
                            waterlocks: { key: 'waterlocks', href: '/product-category/around-the-engine/hoses-and-fittings/exhaust-systems-hoses-and-fittings/waterlocks' },
                        }
                    },
                    fittings: { key: 'fittings', href: '/product-category/around-the-engine/hoses-and-fittings/fittings' },
                    fuelHoses: { key: 'fuel-hoses', href: '/product-category/around-the-engine/hoses-and-fittings/fuel-hoses' },
                    seaStrainers: { key: 'sea-strainers', href: '/product-category/around-the-engine/hoses-and-fittings/sea-strainers' },
                    waterHoses: { key: 'water-hoses', href: '/product-category/around-the-engine/hoses-and-fittings/water-hoses' },
                }
            },
            powerOnBoard: {
                key: 'power-on-board',
                href: '/product-category/around-the-engine/power-on-board',
                items: {
                    batteryCableTags: { key: 'battery-cable-tags', href: '/product-category/around-the-engine/power-on-board/battery-cable-tags' },
                    batteryCables: { key: 'battery-cables', href: '/product-category/around-the-engine/power-on-board/battery-cables' },
                    batteryMainSwitches: { key: 'battery-main-switches', href: '/product-category/around-the-engine/power-on-board/battery-main-switches' },
                    fusesAndFuseHolders: { key: 'fuses-and-fuse-holders', href: '/product-category/around-the-engine/power-on-board/fuses-and-fuse-holders' },
                }
            }
        }
    },
    engineParts: {
        key: 'engine-parts',
        href: '/product-category/engine-parts',
        items: {
            coolingSystems: {
                key: 'cooling-systems',
                href: '/product-category/engine-parts/cooling-systems',
                items: {
                    circulationPumps: { key: 'circulation-pumps', href: '/product-category/engine-parts/cooling-systems/circulation-pumps' },
                    heatExchangers: { key: 'heat-exchangers-aftercoolers', href: '/product-category/engine-parts/cooling-systems/heat-exchangers-aftercoolers' },
                    waterPipes: { key: 'water-pipes-hoses', href: '/product-category/engine-parts/cooling-systems/water-pipes-hoses' },
                    waterPumps: { key: 'water-pumps', href: '/product-category/engine-parts/cooling-systems/water-pumps' },
                }
            },
            electricalSystems: {
                key: 'electrical-systems',
                href: '/product-category/engine-parts/electrical-systems',
                items: {
                    alternators: { key: 'alternators', href: '/product-category/engine-parts/electrical-systems/alternators' },
                    controlUnits: { key: 'control-units', href: '/product-category/engine-parts/electrical-systems/control-units-evc-mdi-ecus' },
                    instrumentPanels: { key: 'instrument-panels-displays', href: '/product-category/engine-parts/electrical-systems/instrument-panels-displays' },
                    sensors: { key: 'sensors', href: '/product-category/engine-parts/electrical-systems/sensors-temperature-pressure-position-etc' },
                    starterMotors: { key: 'starter-motors', href: '/product-category/engine-parts/electrical-systems/starter-motors' },
                    wiringHarnesses: { key: 'wiring-harnesses', href: '/product-category/engine-parts/electrical-systems/wiring-harnesses' },
                }
            },
            engineBlock: {
                key: 'engine-block',
                href: '/product-category/engine-parts/engine-block',
                items: {
                    crankshafts: { key: 'crankshafts-camshafts', href: '/product-category/engine-parts/engine-block/crankshafts-camshafts' },
                    cylinderHeads: { key: 'cylinder-heads', href: '/product-category/engine-parts/engine-block/cylinder-heads' },
                    flywheels: { key: 'flywheels-flywheel-housings', href: '/product-category/engine-parts/engine-block/flywheels-flywheel-housings' },
                    pistons: { key: 'pistons-connecting-rods', href: '/product-category/engine-parts/engine-block/pistons-connecting-rods' },
                    valveCovers: { key: 'valve-covers-oil-sumps', href: '/product-category/engine-parts/engine-block/valve-covers-oil-sumps' },
                    valves: { key: 'valves-accessories', href: '/product-category/engine-parts/engine-block/valves-accessories' },
                }
            },
            lubricationSystem: {
                key: 'lubrication-system',
                href: '/product-category/engine-parts/engine-lubrication-system',
                items: {
                    oilLines: { key: 'oil-lines-accessories', href: '/product-category/engine-parts/engine-lubrication-system/oil-lines-accessories' },
                    oilPumps: { key: 'oil-pumps', href: '/product-category/engine-parts/engine-lubrication-system/oil-pumps' },
                }
            },
            engineMounts: { key: 'engine-mounts', href: '/product-category/engine-parts/engine-mounts-engine-blocks-parts' },
            exhaustSystems: {
                key: 'exhaust-systems',
                href: '/product-category/engine-parts/exhaust-systems',
                items: {
                    exhaustElbows: { key: 'exhaust-elbows', href: '/product-category/engine-parts/exhaust-systems/exhaust-elbows' },
                    exhaustManifolds: { key: 'exhaust-manifolds', href: '/product-category/engine-parts/exhaust-systems/exhaust-manifolds' },
                }
            },
            fuelSystems: {
                key: 'fuel-systems',
                href: '/product-category/engine-parts/fuel-systems',
                items: {
                    fuelFeedPumps: { key: 'fuel-feed-pumps', href: '/product-category/engine-parts/fuel-systems/fuel-feed-pumps' },
                    fuelFilterHousings: { key: 'fuel-filter-housings', href: '/product-category/engine-parts/fuel-systems/fuel-filter-housings' },
                    fuelLines: { key: 'fuel-lines', href: '/product-category/engine-parts/fuel-systems/fuel-lines' },
                    injectionPumps: { key: 'injection-pumps', href: '/product-category/engine-parts/fuel-systems/injection-pumps' },
                    injectors: { key: 'injectors', href: '/product-category/engine-parts/fuel-systems/injectors' },
                }
            },
        }
    },
    engineServiceParts: {
        key: 'engine-service-parts',
        href: '/product-category/engine-service-parts',
        items: {
            oilFilter: { key: 'oil-filters', href: '/product-category/engine-service-parts/oil-filters' },
            fuelFilters: { key: 'fuel-filters', href: '/product-category/engine-service-parts/fuel-filters' },
            airFilters: { key: 'air-filters', href: '/product-category/engine-service-parts/air-filters' },
            crankcaseFilters: { key: 'crankcase-ventilation-filters', href: '/product-category/engine-service-parts/crankcase-ventilation-filters' },
            impellers: { key: 'impellers', href: '/product-category/engine-service-parts/impellers' },
            thermostats: { key: 'thermostats', href: '/product-category/engine-service-parts/thermostats' },
            vBelts: { key: 'v-belts', href: '/product-category/engine-service-parts/v-belts' },
            serviceKits: { key: 'service-kits', href: '/product-category/engine-service-parts/service-kits' },
            anodes: { key: 'anodes', href: '/product-category/engine-service-parts/anodes-engine-service-parts' },
            bellows: { key: 'bellows', href: '/product-category/engine-service-parts/bellows' },
            stuffingBox: { key: 'stuffing-box', href: '/product-category/engine-service-parts/stuffing-box' },
            maintenanceKits: {
                key: 'maintenance-repair-kits',
                href: '/product-category/maintenance-repair-kits',
                items: {
                    engineGaskets: { key: 'engine-gaskets', href: '/product-category/maintenance-repair-kits/engine-gaskets' },
                    saildriveKits: { key: 'saildrive-repair-kits', href: '/product-category/maintenance-repair-kits/saildrive-repair-kits' },
                    waterPumpParts: { key: 'water-pump-parts', href: '/product-category/maintenance-repair-kits/water-pump-parts' },
                }
            },
            oilsAndLiquids: {
                key: 'oils-liquids',
                href: '/product-category/engine-service-parts/oils-liquids',
                items: {
                    additives: { key: 'additives-miscellaneous', href: '/product-category/engine-service-parts/oils-liquids/additives-miscellaneous' },
                    coolant: { key: 'coolant', href: '/product-category/engine-service-parts/oils-liquids/coolant-oils-liquids' },
                    oil: { key: 'oil', href: '/product-category/engine-service-parts/oils-liquids/oil' },
                    transmissionOil: { key: 'transmission-oil', href: '/product-category/engine-service-parts/oils-liquids/transmission-oil' },
                }
            },
            otherMaintenance: {
                key: 'other-maintenance-products',
                href: '/product-category/engine-service-parts/other-maintenance-products',
                items: {
                    sealants: { key: 'sealants-lubricant-paint', href: '/product-category/engine-service-parts/other-maintenance-products/sealants-lubricant-paint' },
                }
            },
        }
    },
    engines: { key: 'engines', href: '/product-category/engines' },
    contactUs: { key: 'contact-us', href: '/contact-us' },
    aboutUs: { key: 'about-us', href: '/about-us' },
};

// Menu labels for each language
const menuLabels: Record<string, Record<string, string>> = {
    en: {
        'home': 'Home',
        'all-products': 'All products',
        'around-the-engine': 'Around The Engine',
        'hoses-and-fittings': 'Hoses And Fittings',
        'exhaust-system': 'Exhaust System',
        'exhaust-hoses': 'Exhaust Hoses',
        'waterlocks': 'Waterlocks',
        'fittings': 'Fittings',
        'fuel-hoses': 'Fuel Hoses',
        'sea-strainers': 'Sea Strainers',
        'water-hoses': 'Water Hoses',
        'power-on-board': 'Power On Board',
        'battery-cable-tags': 'Battery Cable Tags',
        'battery-cables': 'Battery Cables',
        'battery-main-switches': 'Battery Main Switches',
        'fuses-and-fuse-holders': 'Fuses and Fuse Holders',
        'engine-parts': 'Engine Parts',
        'cooling-systems': 'Cooling Systems',
        'circulation-pumps': 'Circulation Pumps',
        'heat-exchangers-aftercoolers': 'Heat Exchangers & Aftercoolers',
        'water-pipes-hoses': 'Water Pipes & Hoses',
        'water-pumps': 'Water Pumps',
        'electrical-systems': 'Electrical Systems',
        'alternators': 'Alternators',
        'control-units': 'Control Units (EVC,MDI,ECU\'S)',
        'instrument-panels-displays': 'Instrument Panels & Displays',
        'sensors': 'Sensors (Temperature, Pressure, Position, etc)',
        'starter-motors': 'Starter Motors',
        'wiring-harnesses': 'Wiring Harnesses',
        'engine-block': 'Engine Block',
        'crankshafts-camshafts': 'Crankshafts & Camshafts',
        'cylinder-heads': 'Cylinder Heads',
        'flywheels-flywheel-housings': 'Flywheels & Flywheel Housings',
        'pistons-connecting-rods': 'Pistons & Connecting Rods',
        'valve-covers-oil-sumps': 'Valve Covers & Oil Sumps',
        'valves-accessories': 'Valves & accessories',
        'lubrication-system': 'Engine Lubrication System',
        'oil-lines-accessories': 'Oil Lines & Accessories',
        'oil-pumps': 'Oil Pumps',
        'engine-mounts': 'Engine Mounts',
        'exhaust-systems': 'Exhaust Systems',
        'exhaust-elbows': 'Exhaust Elbows',
        'exhaust-manifolds': 'Exhaust Manifolds',
        'fuel-systems': 'Fuel Systems',
        'fuel-feed-pumps': 'Fuel Feed Pumps',
        'fuel-filter-housings': 'Fuel Filter Housings',
        'fuel-lines': 'Fuel Lines',
        'injection-pumps': 'Injection Pumps',
        'injectors': 'Injectors',
        'engine-service-parts': 'Engine Service Parts',
        'oil-filters': 'Oil Filter',
        'fuel-filters': 'Fuel Filters',
        'air-filters': 'Air Filters',
        'crankcase-ventilation-filters': 'Crankcase Ventilation Filters',
        'impellers': 'Impellers',
        'thermostats': 'Thermostat',
        'v-belts': 'V-Belts',
        'service-kits': 'Service Kits',
        'anodes': 'Anodes',
        'bellows': 'Bellows',
        'stuffing-box': 'Stuffing Box',
        'maintenance-repair-kits': 'Maintenance & Repair Kits',
        'engine-gaskets': 'Engine Gaskets',
        'saildrive-repair-kits': 'Saildrive Repair Kits',
        'water-pump-parts': 'Water Pump Parts',
        'oils-liquids': 'Oils & Liquids',
        'additives-miscellaneous': 'Additives & Miscellaneous',
        'coolant': 'Coolant',
        'oil': 'Oil',
        'transmission-oil': 'Transmission Oil',
        'other-maintenance-products': 'Other Maintenance Products',
        'sealants-lubricant-paint': 'Sealants, Lubricant & Paint',
        'engines': 'Engines',
        'contact-us': 'Contact us',
        'about-us': 'About us',
    },
    de: {
        'home': 'Startseite',
        'all-products': 'Alle Produkte',
        'around-the-engine': 'Um Den Motor',
        'hoses-and-fittings': 'Schläuche Und Armaturen',
        'exhaust-system': 'Abgassystem',
        'exhaust-hoses': 'Abgasschläuche',
        'waterlocks': 'Wasserschlösser',
        'fittings': 'Armaturen',
        'fuel-hoses': 'Kraftstoffschläuche',
        'sea-strainers': 'Seewasserfilter',
        'water-hoses': 'Wasserschläuche',
        'power-on-board': 'Strom An Bord',
        'battery-cable-tags': 'Batteriekabel-Etiketten',
        'battery-cables': 'Batteriekabel',
        'battery-main-switches': 'Batterie-Hauptschalter',
        'fuses-and-fuse-holders': 'Sicherungen Und Sicherungshalter',
        'engine-parts': 'motorenteile',
        'cooling-systems': 'Kühlsysteme',
        'circulation-pumps': 'Umwälzpumpen',
        'heat-exchangers-aftercoolers': 'Wärmetauscher & Ladeluftkühler',
        'water-pipes-hoses': 'Wasserrohre & Schläuche',
        'water-pumps': 'Wasserpumpen',
        'electrical-systems': 'Elektrische Systeme',
        'alternators': 'Lichtmaschinen',
        'control-units': 'Steuergeräte (EVC,MDI,ECU)',
        'instrument-panels-displays': 'Instrumententafeln & Displays',
        'sensors': 'Sensoren (Temperatur, Druck, Position, etc)',
        'starter-motors': 'Anlasser',
        'wiring-harnesses': 'Kabelbäume',
        'engine-block': 'Motorblock',
        'crankshafts-camshafts': 'Kurbelwellen & Nockenwellen',
        'cylinder-heads': 'Zylinderköpfe',
        'flywheels-flywheel-housings': 'Schwungräder & Schwungradgehäuse',
        'pistons-connecting-rods': 'Kolben & Pleuelstangen',
        'valve-covers-oil-sumps': 'Ventildeckel & Ölwanne',
        'valves-accessories': 'Ventile & Zubehör',
        'lubrication-system': 'Motorschmiersystem',
        'oil-lines-accessories': 'Ölleitungen & Zubehör',
        'oil-pumps': 'Ölpumpen',
        'engine-mounts': 'Motorlager',
        'exhaust-systems': 'Abgassysteme',
        'exhaust-elbows': 'Abgasbögen',
        'exhaust-manifolds': 'Abgaskrümmer',
        'fuel-systems': 'Kraftstoffsysteme',
        'fuel-feed-pumps': 'Kraftstoffförderpumpen',
        'fuel-filter-housings': 'Kraftstofffiltergehäuse',
        'fuel-lines': 'Kraftstoffleitungen',
        'injection-pumps': 'Einspritzpumpen',
        'injectors': 'Einspritzdüsen',
        'engine-service-parts': 'ersatzteile-fur-motoren',
        'oil-filters': 'Ölfilter',
        'fuel-filters': 'Kraftstofffilter',
        'air-filters': 'Luftfilter',
        'crankcase-ventilation-filters': 'Kurbelgehäuse-Entlüftungsfilter',
        'impellers': 'Impeller',
        'thermostats': 'Thermostat',
        'v-belts': 'Keilriemen',
        'service-kits': 'Service-Kits',
        'anodes': 'Anoden',
        'bellows': 'Faltenbälge',
        'stuffing-box': 'Stopfbuchsen',
        'maintenance-repair-kits': 'Wartungs- & Reparatursätze',
        'engine-gaskets': 'Motordichtungen',
        'saildrive-repair-kits': 'Saildrive-Reparatursätze',
        'water-pump-parts': 'Wasserpumpenteile',
        'oils-liquids': 'Öle & Flüssigkeiten',
        'additives-miscellaneous': 'Additive & Sonstiges',
        'coolant': 'Kühlmittel',
        'oil': 'Öl',
        'transmission-oil': 'Getriebeöl',
        'other-maintenance-products': 'Andere Wartungsprodukte',
        'sealants-lubricant-paint': 'Dichtmittel, Schmiermittel & Farbe',
        'engines': 'Motoren',
        'contact-us': 'Kontaktiere uns',
        'about-us': 'Über uns',
    },
    es: {
        'home': 'Inicio',
        'all-products': 'Todos los productos',
        'around-the-engine': 'Alrededor Del Motor',
        'hoses-and-fittings': 'Mangueras Y Accesorios',
        'exhaust-system': 'Sistema De Escape',
        'exhaust-hoses': 'Mangueras De Escape',
        'waterlocks': 'Cierres De Agua',
        'fittings': 'Accesorios',
        'fuel-hoses': 'Mangueras De Combustible',
        'sea-strainers': 'Filtros De Agua Salada',
        'water-hoses': 'Mangueras De Agua',
        'power-on-board': 'Energía A Bordo',
        'battery-cable-tags': 'Etiquetas De Cables De Batería',
        'battery-cables': 'Cables De Batería',
        'battery-main-switches': 'Interruptores Principales De Batería',
        'fuses-and-fuse-holders': 'Fusibles Y Portafusibles',
        'engine-parts': 'Piezas Del Motor',
        'cooling-systems': 'Sistemas De Refrigeración',
        'circulation-pumps': 'Bombas De Circulación',
        'heat-exchangers-aftercoolers': 'Intercambiadores De Calor Y Postenfriadores',
        'water-pipes-hoses': 'Tuberías Y Mangueras De Agua',
        'water-pumps': 'Bombas De Agua',
        'electrical-systems': 'Sistemas Eléctricos',
        'alternators': 'Alternadores',
        'control-units': 'Unidades De Control (EVC,MDI,ECU)',
        'instrument-panels-displays': 'Paneles De Instrumentos Y Pantallas',
        'sensors': 'Sensores (Temperatura, Presión, Posición, etc)',
        'starter-motors': 'Motores De Arranque',
        'wiring-harnesses': 'Arnés De Cables',
        'engine-block': 'Bloque Del Motor',
        'crankshafts-camshafts': 'Cigüeñales Y Árboles De Levas',
        'cylinder-heads': 'Culatas',
        'flywheels-flywheel-housings': 'Volantes Y Carcasas De Volante',
        'pistons-connecting-rods': 'Pistones Y Bielas',
        'valve-covers-oil-sumps': 'Tapas De Válvulas Y Cárter De Aceite',
        'valves-accessories': 'Válvulas Y Accesorios',
        'lubrication-system': 'Sistema De Lubricación Del Motor',
        'oil-lines-accessories': 'Líneas De Aceite Y Accesorios',
        'oil-pumps': 'Bombas De Aceite',
        'engine-mounts': 'Soportes Del Motor',
        'exhaust-systems': 'Sistemas De Escape',
        'exhaust-elbows': 'Codos De Escape',
        'exhaust-manifolds': 'Colectores De Escape',
        'fuel-systems': 'Sistemas De Combustible',
        'fuel-feed-pumps': 'Bombas De Alimentación De Combustible',
        'fuel-filter-housings': 'Carcasas De Filtros De Combustible',
        'fuel-lines': 'Líneas De Combustible',
        'injection-pumps': 'Bombas De Inyección',
        'injectors': 'Inyectores',
        'engine-service-parts': 'Piezas De Servicio Del Motor',
        'oil-filters': 'Filtros De Aceite',
        'fuel-filters': 'Filtros De Combustible',
        'air-filters': 'Filtros De Aire',
        'crankcase-ventilation-filters': 'Filtros De Ventilación Del Cárter',
        'impellers': 'Impulsores',
        'thermostats': 'Termostato',
        'v-belts': 'Correas En V',
        'service-kits': 'Kits De Servicio',
        'anodes': 'Ánodos',
        'bellows': 'Fuelles',
        'stuffing-box': 'Cajas De Estopas',
        'maintenance-repair-kits': 'Kits De Mantenimiento Y Reparación',
        'engine-gaskets': 'Juntas Del Motor',
        'saildrive-repair-kits': 'Kits De Reparación Saildrive',
        'water-pump-parts': 'Piezas De Bomba De Agua',
        'oils-liquids': 'Aceites Y Líquidos',
        'additives-miscellaneous': 'Aditivos Y Varios',
        'coolant': 'Refrigerante',
        'oil': 'Aceite',
        'transmission-oil': 'Aceite De Transmisión',
        'other-maintenance-products': 'Otros Productos De Mantenimiento',
        'sealants-lubricant-paint': 'Selladores, Lubricantes Y Pintura',
        'engines': 'motores',
        'contact-us': 'Contáctenos',
        'about-us': 'Sobre nosotros',
    },
    nl: {
        'home': 'Home',
        'all-products': 'Alle producten',
        'around-the-engine': 'Rondom De Motor',
        'hoses-and-fittings': 'Slangen En Fittingen',
        'exhaust-system': 'Uitlaatsysteem',
        'exhaust-hoses': 'Uitlaatslangen',
        'waterlocks': 'Waterlocks',
        'fittings': 'Fittingen',
        'fuel-hoses': 'Brandstofslangen',
        'sea-strainers': 'Zeefilters',
        'water-hoses': 'Waterslangen',
        'power-on-board': 'Stroom Aan Boord',
        'battery-cable-tags': 'Batterijkabel-Labels',
        'battery-cables': 'Batterijkabels',
        'battery-main-switches': 'Batterij-Hoofschakelaars',
        'fuses-and-fuse-holders': 'Zekeringen En Zekeringhouders',
        'engine-parts': 'motor-onderdelen',
        'cooling-systems': 'Koelsystemen',
        'circulation-pumps': 'Circulatiepompen',
        'heat-exchangers-aftercoolers': 'Warmtewisselaars & Nakoelers',
        'water-pipes-hoses': 'Waterleidingen & Slangen',
        'water-pumps': 'Waterpompen',
        'electrical-systems': 'Elektrische Systemen',
        'alternators': 'Dynamos',
        'control-units': 'Besturingseenheden (EVC,MDI,ECU)',
        'instrument-panels-displays': 'Instrumentenpanelen & Displays',
        'sensors': 'Sensoren (Temperatuur, Druk, Positie, etc)',
        'starter-motors': 'Startmotoren',
        'wiring-harnesses': 'Kabelbomen',
        'engine-block': 'Motorblok',
        'crankshafts-camshafts': 'Krukas & Nokkenas',
        'cylinder-heads': 'Cilinderkoppen',
        'flywheels-flywheel-housings': 'Vliegwielen & Vliegwielhuizen',
        'pistons-connecting-rods': 'Zuigers & Drijfstangen',
        'valve-covers-oil-sumps': 'Kleppendeksel & Oliecarter',
        'valves-accessories': 'Kleppen & Accessoires',
        'lubrication-system': 'Motorsmeringsysteem',
        'oil-lines-accessories': 'Olieleidingen & Accessoires',
        'oil-pumps': 'Oliepompen',
        'engine-mounts': 'Motorsteunen',
        'exhaust-systems': 'Uitlaatsystemen',
        'exhaust-elbows': 'Uitlaatbochten',
        'exhaust-manifolds': 'Uitlaatspruitstukken',
        'fuel-systems': 'Brandstofsystemen',
        'fuel-feed-pumps': 'Brandstofopvoerpompen',
        'fuel-filter-housings': 'Brandstoffilterhuis',
        'fuel-lines': 'Brandstofleidingen',
        'injection-pumps': ' inspuitpompen',
        'injectors': 'Verstuivers',
        'engine-service-parts': 'service-onderdelen',
        'oil-filters': 'Oliefilters',
        'fuel-filters': 'Brandstoffilters',
        'air-filters': 'Luchtfilters',
        'crankcase-ventilation-filters': 'Carterontluchtingsfilters',
        'impellers': 'Impellers',
        'thermostats': 'Thermostaten',
        'v-belts': 'V-Snaar',
        'service-kits': 'Servicekits',
        'anodes': 'Anodes',
        'bellows': 'Balg',
        'stuffing-box': 'Stuwingbox',
        'maintenance-repair-kits': 'Onderhouds- & Reparatiesets',
        'engine-gaskets': 'Motorpakkingen',
        'saildrive-repair-kits': 'Saildrive-Reparatiesets',
        'water-pump-parts': 'Waterpomponderdelen',
        'oils-liquids': 'Oliën & Vloeistoffen',
        'additives-miscellaneous': 'Additieven & Diversen',
        'coolant': 'Koelvloeistof',
        'oil': 'Olie',
        'transmission-oil': 'Transmissieolie',
        'other-maintenance-products': 'Overige Onderhoudsproducten',
        'sealants-lubricant-paint': 'Afdichtmiddelen, Smeermiddel & Verf',
        'engines': 'Motoren',
        'contact-us': 'Neem contact op',
        'about-us': 'Over ons',
    },
};

// Helper to convert menu structure to MenuItem array
function buildMenuFromStructure(
    structure: any,
    lang: string
): MenuItem[] {
    const labels = menuLabels[lang] || menuLabels.en;

    function processItem(item: any): MenuItem {
        const menuItem: MenuItem = {
            name: labels[item.key] || item.key,
            key: item.key,
            href: getLocalizedHref(item.href, lang),
        };

        if (item.items) {
            const subItems: MenuItem[] = [];
            for (const key of Object.keys(item.items)) {
                subItems.push(processItem(item.items[key]));
            }
            if (subItems.length > 0) {
                menuItem.items = subItems;
            }
        }

        return menuItem;
    }

    const menu: MenuItem[] = [];
    for (const key of Object.keys(structure)) {
        menu.push(processItem(structure[key]));
    }

    return menu;
}

export async function getStaticNavMenu(lang: string = 'en', dict?: any): Promise<MenuItem[]> {
    // Build menu from static structure
    const menu = buildMenuFromStructure(staticMenuStructure, lang);
    return menu;
}

// Keep old function name for compatibility
export async function getDynamicNavMenu(lang: string = 'en', dict?: any): Promise<MenuItem[]> {
    return getStaticNavMenu(lang, dict);
}
