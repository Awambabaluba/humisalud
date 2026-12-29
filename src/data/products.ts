// Catálogo desacoplado. Los precios son OBSERVADOS según el estudio de mercado
// (14–17 jun 2026, fuentes citadas) y deben re-verificarse antes de publicar.
// Donde el estudio no aporta datos concretos usamos {{DATO_PENDIENTE}}.

export type Tecnologia = "Ultrasónico" | "Evaporativo" | "Vapor caliente" | "Híbrido" | "UV-C";

export type RangoPrecio = "Económico" | "Medio" | "Alto" | "Premium";

type TriBool = boolean | "DATO_PENDIENTE";
type AsistenteVoz = "Alexa" | "Google" | "Siri";

export interface AtributosProducto {
  control: {
    higrostato: TriBool; // sensor de humedad integrado
    modoAuto: TriBool; // ajusta vapor según humedad
    wifiApp: TriBool;
    asistentesVoz: AsistenteVoz[] | "DATO_PENDIENTE";
    temporizador: TriBool;
    apagadoAutoSinAgua: TriBool;
  };
  confort: {
    modoNoche: TriBool; // velocidad silenciosa
    luzApagable: TriBool;
    boquilla360: TriBool;
    indicadorAgua: TriBool;
    topFill: TriBool; // rellenado superior
  };
  mantenimiento: {
    filtroRequerido: TriBool;
    filtroCosteAnualEur?: number | "DATO_PENDIENTE";
    bocaAncha: TriBool; // facilita limpiar el depósito
    cartuchoAntical: TriBool;
    autolimpieza: TriBool;
    uvc: TriBool; // lámpara UV-C interna
  };
  extras: {
    aromaterapia: TriBool;
    vaporCaliente: TriBool; // opción de vapor templado/caliente
    ionizador: TriBool;
    consumoW?: number | "DATO_PENDIENTE";
  };
}

export interface Producto {
  slug: string;
  nombre: string;
  marca: string;
  modelo: string;
  imagen?: string; // dejar vacío hasta tener imagen oficial
  precioOrientativo: string; // string para reflejar rangos / multi-tienda
  precioMin?: number;
  /** Precio de referencia (el más alto observado). Si precioMin < precioReferencia, se considera oferta activa. Actualizado por la tarea diaria de revisión de precios. */
  precioReferencia?: number;
  precioComprobadoEn?: string;
  rango: RangoPrecio;
  tecnologia: Tecnologia;
  capacidadL: number | "DATO_PENDIENTE";
  coberturaM2?: number | "DATO_PENDIENTE";
  ruidoDb?: number | "DATO_PENDIENTE";
  autonomiaH?: number | "DATO_PENDIENTE";
  valoracionEditorial: number; // 0–100, según metodología sección 6 del estudio
  idealPara: string[];
  noRecomendadoPara: string[];
  ventajas: string[];
  inconvenientes: string[];
  caracteristicas: string[];
  atributos?: AtributosProducto;
  resumen: string;
  enlaceAfiliado: string; // {{ENLACE_AFILIADO}} — placeholder hasta dar de alta tracking
  comercio: "Amazon" | "PcComponentes" | "El Corte Inglés" | "Cecotec" | "MediaMarkt";
  fechaActualizacion: string;
  fuentes: string[];
  datosPendientes?: string[];
}

const HOY = "2026-06-17";
const PEND = "DATO_PENDIENTE" as const;

export const productos: Producto[] = [
  {
    slug: "beurer-lb-300-plus",
    nombre: "Beurer LB 300 Plus",
    marca: "Beurer",
    modelo: "LB 300 Plus",
    imagen:
      "https://res.cloudinary.com/beurer/image/upload/w_820,f_auto/v1705682628/stibo-live/lb300-web-main-image-de-v01-beurer.jpg",
    precioOrientativo: "119,99 €",
    precioMin: 139.99,
    precioReferencia: 139.99,
    precioComprobadoEn: "2026-12-21",
    rango: "Alto",
    tecnologia: "Evaporativo",
    capacidadL: 3,
    coberturaM2: 45,
    ruidoDb: 35, // 34,8 dB(A) en modo noche medidos con sonómetro por lacasasibarita.es, sobre 32,8 dB(A) de ruido de fondo; Beurer no publica dB
    autonomiaH: 17, // 16 h 45 min en velocidad 2 medidos por lacasasibarita.es (unos 170 ml/h reales)
    valoracionEditorial: 86,
    idealPara: [
      "Salones y estancias abiertas de hasta 45 m²",
      "Zonas de agua dura, donde el polvo blanco de un ultrasónico se nota",
      "Quien prefiera higiene verificada por un laboratorio ajeno a la marca",
    ],
    noRecomendadoPara: [
      "Quien quiera control por app o asistentes de voz",
      "Quien no quiera cambiar un filtro cada seis meses",
      "Quien use aceites esenciales",
      "Presupuesto ajustado",
    ],
    ventajas: [
      "Evaporativo de hasta 45 m²: el único del catálogo que cubre un salón sin repartir minerales por los muebles",
      "Ganó el comparativo de humidificadores de Stiftung Warentest de octubre de 2025, con nota global de 1,9 sobre ocho aparatos y un 0,9 en carga de gérmenes",
      "34,8 dB(A) en modo noche medidos con sonómetro por lacasasibarita.es, con el ruido de fondo de la sala en 32,8 dB(A)",
      "Reparte la humedad de forma pareja: 46 % a un metro y 44 % a tres metros tras tres horas en esa misma prueba",
      "Seca el filtro al terminar, que es lo que evita dejarlo húmedo entre usos",
      "Modo automático con la humedad relativa en pantalla y solo 26 W de consumo",
    ],
    inconvenientes: [
      "Depósito de 3 L, el más pequeño de los que recomendamos para salón",
      "Filtro de evaporación cada seis meses (referencia 110005), con coste recurrente",
      "Sin wifi ni app, a diferencia del Levoit NeoClassic 650S o del Dreo 713S",
      "Beurer avisa de que no admite aceites esenciales",
      "A velocidad máxima sube a 48,2 dB(A), medidos también con sonómetro",
    ],
    caracteristicas: [
      "Evaporación en frío, hasta 300 ml/h",
      "Depósito de 3 L con tres velocidades de ventilador",
      "Modo automático, indicación de la humedad relativa y temporizador de 1 a 9 h",
      "Función de secado del filtro y aviso de cambio a los 6 meses",
      "26 W de consumo, 23 x 23 x 35 cm y 2,92 kg",
    ],
    atributos: {
      control: {
        higrostato: true,
        modoAuto: true,
        wifiApp: false,
        asistentesVoz: [],
        temporizador: true, // 1 a 9 h (ficha oficial Beurer)
        apagadoAutoSinAgua: true,
      },
      confort: {
        modoNoche: true,
        luzApagable: PEND, // el indicador de humedad es luminoso; la ficha no dice si se apaga
        boquilla360: false, // evaporativo: no tiene boquilla, el aire sale por la rejilla superior
        indicadorAgua: true,
        topFill: PEND,
      },
      mantenimiento: {
        filtroRequerido: true,
        filtroCosteAnualEur: PEND, // el recambio 110005 se mueve entre 21 y 28 € según tienda, y dura 6 meses
        bocaAncha: PEND,
        cartuchoAntical: false, // no hace falta: la cal queda retenida en el filtro
        autolimpieza: false,
        uvc: false,
      },
      extras: {
        aromaterapia: false, // la ficha de Beurer lo descarta expresamente
        vaporCaliente: false,
        ionizador: false,
        consumoW: 26,
      },
    },
    resumen:
      "El primer Beurer del catálogo y el único evaporativo que cubre un salón de verdad: hasta 45 m², frente a los 32 m² del Philips HU2716 y los 20 a 30 m² del Xiaomi evaporativo. También es el único aparato que tenemos analizado que ha ganado el comparativo de una organización de consumidores, el de Stiftung Warentest de octubre de 2025, donde además sacó la mejor nota en carga de gérmenes. En las medidas con sonómetro de lacasasibarita.es se queda en 34,8 dB(A) en modo noche y reparte la humedad casi igual a uno y a tres metros, el punto flaco habitual en una estancia grande. A cambio el depósito es de solo 3 L, no tiene app y el filtro se cambia cada seis meses.",
    enlaceAfiliado: "https://www.amazon.es/dp/B0CB7WFC2V?tag=humisalud-21",
    comercio: "Amazon",
    fechaActualizacion: "2026-12-14",
    fuentes: [
      "Beurer.com, ficha oficial LB 300 Plus en español (14/12/2026)",
      "Beurer.com, ficha global LB 300 Plus (14/12/2026)",
      "lacasasibarita.es, prueba del Beurer LB 300 Plus con sonómetro y ruido de fondo (14/12/2026)",
      "Infoboard.de, resultado del comparativo de Stiftung Warentest 10/2025 (14/12/2026)",
      "Motivs.eu, ficha técnica LB 300 Plus (14/12/2026)",
      "Globerada.com, comparador de precios del LB 300 Plus (14/12/2026)",
    ],
    datosPendientes: [
      "Precio exacto en Amazon.es: los 119,99 € salen del comparador de Globerada y de la prueba de lacasasibarita.es; la ficha de Amazon.es responde 503 y no se pudo leer",
      "Coste anual del filtro: el recambio 110005 va de 21 a 28 € según tienda y dura 6 meses",
      "Rellenado superior y boca ancha del depósito (no constan en la ficha de Beurer)",
      "Si la luz del indicador de humedad se puede apagar",
      "Decibelios oficiales: Beurer no los publica, y los 34,8 y 48,2 dB(A) son medidas de lacasasibarita.es",
    ],
  },
  {
    slug: "cecotec-breezecare-2900-smart",
    nombre: "Cecotec BreezeCare 2900 Smart",
    marca: "Cecotec",
    modelo: "BreezeCare 2900 Smart",
    imagen: "https://m.media-amazon.com/images/I/71bqLFLHK7L._AC_SL1500_.jpg",
    precioOrientativo: "39,90 €",
    precioMin: 37.9,
    precioReferencia: 39.9,
    precioComprobadoEn: "2026-12-07",
    rango: "Económico",
    tecnologia: "Ultrasónico",
    capacidadL: 4.5,
    coberturaM2: 30,
    ruidoDb: PEND, // Cecotec no publica dB oficiales de esta gama
    autonomiaH: 15, // 4,5 L ÷ 300 mL/h a máximo
    valoracionEditorial: 78,
    idealPara: [
      "Dormitorios y despachos de hasta 30 m²",
      "Primer humidificador con higrostato",
      "Presupuesto ajustado sin renunciar al modo automático",
    ],
    noRecomendadoPara: [
      "Salones grandes",
      "Quien quiera app o asistentes de voz",
      "Quien necesite fijar el objetivo de humedad por debajo del 45 %",
    ],
    ventajas: [
      "4,5 L de depósito por menos de 40 €",
      "Higrostato digital con modo automático, regulable entre el 45 % y el 90 %",
      "300 ml/h, suficiente para unos 30 m²",
      "Pantalla táctil y mando a distancia incluido",
      "Temporizador programable de hasta 8 h",
    ],
    inconvenientes: [
      "El objetivo de humedad no baja del 45 %, por encima del 40 % que el RITE fija como suelo del confort",
      "Sin wifi ni asistentes de voz, a diferencia del Xiaomi Smart Humidifier 2, que cuesta pocos euros más",
      "Cecotec no publica los decibelios, así que para un dormitorio no hay dato de ruido",
      "Ultrasónico: con agua del grifo puede dejar polvo blanco",
    ],
    caracteristicas: [
      "Ultrasónico de vapor frío, 300 ml/h",
      "Depósito 4,5 L con higrostato digital del 45 % al 90 %",
      "Pantalla táctil, mando a distancia y temporizador de hasta 8 h",
      "Filtro cerámico extraíble",
      "25 W de consumo (ficha Amazon.es)",
    ],
    atributos: {
      control: {
        higrostato: true,
        modoAuto: true,
        wifiApp: false, // el "Smart" es el higrostato digital; el conectado de la gama es el 4000 Connected
        asistentesVoz: [],
        temporizador: true,
        apagadoAutoSinAgua: PEND,
      },
      confort: {
        modoNoche: PEND,
        luzApagable: PEND,
        boquilla360: PEND,
        indicadorAgua: PEND,
        topFill: PEND,
      },
      mantenimiento: {
        filtroRequerido: true, // filtro cerámico extraíble; Cecotec no publica periodicidad ni precio del recambio
        bocaAncha: PEND,
        cartuchoAntical: PEND,
        autolimpieza: false,
        uvc: false,
      },
      extras: {
        aromaterapia: PEND,
        vaporCaliente: false, // el de vapor caliente de la gama es el BreezeCare 3500 Warm
        ionizador: false,
        consumoW: 25,
      },
    },
    resumen:
      "Llena el hueco que tenía el catálogo entre el difusor de 300 ml y los conectados de más de 50 €. Por 39,90 € trae 4,5 L, 300 ml/h para unos 30 m² y un higrostato con modo automático que corta cuando la habitación ya está húmeda, que es justo lo que no tiene el Pure Aroma 300 Yang. Dos avisos antes de pasar por caja: el objetivo de humedad no se puede bajar del 45 %, por encima del 40 % que el RITE marca como suelo del rango de confort, y Cecotec no publica los decibelios, así que para el dormitorio no podemos decirte cuánto se oye.",
    enlaceAfiliado: "https://www.amazon.es/dp/B0DW4G7RXS?tag=humisalud-21",
    comercio: "Amazon",
    fechaActualizacion: "2026-11-02",
    fuentes: [
      "Cecotec.es ficha BreezeCare 2900 Smart (02/11/2026)",
      "Amazon.es ficha B0DW4G7RXS (02/11/2026)",
      "PcComponentes ficha BreezeCare 2900 Smart (02/11/2026)",
    ],
    datosPendientes: [
      "Decibelios de funcionamiento (Cecotec no los publica)",
      "Precio exacto en Amazon.es: los 39,90 € son el PVP oficial de Cecotec y el precio de PcComponentes; la ficha de Amazon.es no se pudo leer entera",
      "Apagado automático por falta de agua (no consta en la ficha de Cecotec)",
      "Aromaterapia, llenado superior y modo noche (no constan en ficha)",
      "Autonomía oficial a velocidad mínima",
      "Periodicidad y precio del recambio del filtro cerámico",
    ],
  },
  {
    slug: "cecotec-pure-aroma-300-yang",
    nombre: "Cecotec Pure Aroma 300 Yang",
    marca: "Cecotec",
    modelo: "Pure Aroma 300 Yang",
    imagen: "https://m.media-amazon.com/images/I/611U4nRGkkL._AC_SL1000_.jpg",
    precioOrientativo: "26,90 €",
    precioMin: 24.9,
    precioReferencia: 26.9,
    precioComprobadoEn: "2026-12-24",
    rango: "Económico",
    tecnologia: "Ultrasónico",
    capacidadL: 0.3,
    coberturaM2: 15,
    ruidoDb: PEND, // Cecotec no publica dB oficiales
    autonomiaH: 6, // estimado por temporizador máx. 6 h (manual técnico)
    valoracionEditorial: 72,
    idealPara: ["Dormitorios pequeños", "Aromaterapia ocasional", "Regalo bajo presupuesto"],
    noRecomendadoPara: ["Salones", "Uso continuo nocturno largo", "Bebés (capacidad insuficiente)"],
    ventajas: [
      "Precio de entrada muy competitivo",
      "Tamaño compacto, fácil de ubicar",
      "Función difusor de aromas",
    ],
    inconvenientes: [
      "Depósito de solo 300 ml: autonomía limitada",
      "Polvo blanco si se usa agua del grifo",
      "Cobertura reducida (~15 m²)",
    ],
    caracteristicas: [
      "Tecnología ultrasónica de vapor frío",
      "Depósito 300 ml",
      "Disponible en Cecotec, PcComponentes y Amazon",
    ],
    atributos: {
      control: {
        higrostato: false,
        modoAuto: false,
        wifiApp: false,
        asistentesVoz: [],
        temporizador: PEND,
        apagadoAutoSinAgua: true,
      },
      confort: {
        modoNoche: false,
        luzApagable: PEND,
        boquilla360: true,
        indicadorAgua: true,
        topFill: false,
      },
      mantenimiento: {
        filtroRequerido: false,
        bocaAncha: false,
        cartuchoAntical: false,
        autolimpieza: false,
        uvc: false,
      },
      extras: {
        aromaterapia: true,
        vaporCaliente: false,
        ionizador: false,
        consumoW: 24,
      },
    },
    resumen:
      "Difusor ultrasónico de entrada que cumple para habitaciones pequeñas y para perfumar el aire de vez en cuando. No le pidas hacer de humidificador en un salón ni tenerlo encendido toda la noche en el cuarto del bebé.",
    enlaceAfiliado:
      "https://www.amazon.es/Cecotec-Humidificador-Temporizador-aromaterapia-Ultrasilencioso/dp/B07MSJDB8M?tag=humisalud-21",
    comercio: "Amazon",
    fechaActualizacion: HOY,
    fuentes: ["Cecotec.es (17/06/2026)", "PcComponentes (17/06/2026)", "Amazon.es (17/06/2026)"],
    datosPendientes: ["dB de funcionamiento (Cecotec no lo publica)"],
  },
  {
    slug: "dreo-713s",
    nombre: "Dreo 713S",
    marca: "Dreo",
    modelo: "713S (HM713S)",
    imagen: "https://es.dreo.com/cdn/shop/files/DR-HHM003S_Silver.png",
    precioOrientativo: "109,99 €",
    precioMin: 99.99,
    precioReferencia: 109.99,
    precioComprobadoEn: "2026-12-07",
    rango: "Alto",
    tecnologia: "Híbrido",
    capacidadL: 6,
    coberturaM2: 51, // 550 ft² en la ficha oficial Dreo; Revista Gadget lo da como 9–51 m²
    ruidoDb: 28, // 28 dB (ficha oficial Dreo y análisis de Revista Gadget)
    autonomiaH: 60, // hasta 60 h en niebla fría al mínimo (ficha oficial Dreo)
    valoracionEditorial: 84,
    idealPara: ["Salones", "Estancias grandes", "Invierno con calefacción"],
    noRecomendadoPara: ["Presupuesto ajustado", "Quien solo piense usar agua del grifo"],
    ventajas: [
      "Vapor caliente y frío con control por app, que el Winix L500 no tiene",
      "500 ml/h en niebla caliente y 300 ml/h en fría, para unos 51 m²",
      "28 dB y hasta 60 h seguidas sin rellenar",
      "Modo automático con precisión de ±5 % y objetivo ajustable entre 30 y 90 % de humedad",
      "Top-fill de 6 L con dos bandejas para aceites esenciales",
    ],
    inconvenientes: [
      "El cartucho antical se vende aparte, así que con agua del grifo deja polvo blanco",
      "Con la niebla caliente el consumo sube de 26 W a 280 W",
      "Las 60 h de autonomía son con niebla fría al mínimo; en caliente baja mucho",
    ],
    caracteristicas: [
      "Ultrasónico híbrido, 300 ml/h en frío y 500 ml/h en caliente",
      "Conectado (app Dreo) con Alexa y Google Home",
      "Top-fill 6 L con tubo de salida desmontable",
      "Tres modos: manual con tres niveles, automático y Sueño",
      "26 W en niebla fría y 280 W en niebla caliente (ficha oficial Dreo)",
    ],
    atributos: {
      control: {
        higrostato: true,
        modoAuto: true,
        wifiApp: true,
        asistentesVoz: ["Alexa", "Google"],
        temporizador: true,
        apagadoAutoSinAgua: true,
      },
      confort: {
        modoNoche: true,
        luzApagable: true,
        boquilla360: PEND,
        indicadorAgua: true,
        topFill: true,
      },
      mantenimiento: {
        filtroRequerido: false,
        bocaAncha: PEND,
        cartuchoAntical: false, // compatible, pero Dreo lo vende por separado
        autolimpieza: false,
        uvc: false,
      },
      extras: {
        aromaterapia: true,
        vaporCaliente: true,
        ionizador: false,
        consumoW: 26, // en niebla fría; 280 W con la caliente
      },
    },
    resumen:
      "El primer Dreo del catálogo, pensado para el salón. Frente al Winix L500, el otro híbrido de depósito grande, sube de 400 a 500 ml/h de vapor caliente, baja de 30 a 28 dB, añade app con Alexa y Google y cuesta unos 20 € menos, aunque se queda en 6 L en vez de 7,5 L. El cartucho antical se vende aparte, así que con agua del grifo acabarás viendo polvo blanco, y la niebla caliente dispara el consumo de 26 W a 280 W.",
    enlaceAfiliado: "https://www.amazon.es/dp/B0CB4CK3ZS?tag=humisalud-21",
    comercio: "Amazon",
    fechaActualizacion: "2026-10-26",
    fuentes: [
      "Dreo.com ficha HM713S (26/10/2026)",
      "Es.dreo.com ficha Humidificador 713S (26/10/2026)",
      "Revista Gadget, análisis del Dreo HM713S (03/03/2026)",
      "Amazon.es ficha B0CB4CK3ZS (26/10/2026)",
    ],
    datosPendientes: [
      "Precio exacto en Amazon.es: los 109,99 € salen de fuentes secundarias, la ficha no se pudo leer directamente (la tienda oficial Dreo España lo marca a 99,99 €)",
      "Boquilla orientable 360 grados (la ficha no lo especifica)",
      "Temperatura real de la niebla caliente: Dreo España dice 56 °C y Revista Gadget midió unos 30 °C",
    ],
  },
  {
    slug: "levoit-dual-200s",
    nombre: "Levoit Dual 200S",
    marca: "Levoit",
    modelo: "Dual 200S",
    imagen:
      "https://levoit.com/cdn/shop/products/dual-200s-smart-top-fill-humidifier-509863.jpg?v=1763633383",
    precioOrientativo: "69,99 €",
    precioMin: 52.99,
    precioReferencia: 69.99,
    precioComprobadoEn: "2026-12-25",
    rango: "Medio",
    tecnologia: "Ultrasónico",
    capacidadL: 3,
    coberturaM2: 25,
    ruidoDb: 28, // ≤28 dB modo bajo (ficha Levoit)
    autonomiaH: 25, // a velocidad mínima (levoit.com)
    valoracionEditorial: 84,
    idealPara: ["Dormitorios medianos", "Habitaciones infantiles", "Uso nocturno"],
    noRecomendadoPara: ["Salones grandes", "Quienes buscan vapor caliente esterilizado"],
    ventajas: [
      "Top-fill: rellenado y limpieza sencillos",
      "Control por app y voz",
      "Modo silencioso adecuado para dormitorio",
    ],
    inconvenientes: [
      "Como ultrasónico, exige agua destilada para evitar polvo blanco",
      "Filtro/cartucho antical requiere mantenimiento",
    ],
    caracteristicas: ["Ultrasónico vapor frío", "Conectado (VeSync)", "Top-fill 3 L"],
    atributos: {
      control: {
        higrostato: true,
        modoAuto: true,
        wifiApp: true,
        asistentesVoz: ["Alexa", "Google"],
        temporizador: true,
        apagadoAutoSinAgua: true,
      },
      confort: {
        modoNoche: true,
        luzApagable: true,
        boquilla360: true,
        indicadorAgua: true,
        topFill: true,
      },
      mantenimiento: {
        filtroRequerido: false,
        bocaAncha: true,
        cartuchoAntical: true,
        autolimpieza: false,
        uvc: false,
      },
      extras: {
        aromaterapia: true,
        vaporCaliente: false,
        ionizador: false,
        consumoW: 25,
      },
    },
    resumen:
      "Un conectado de gama media que en las reseñas verificadas siempre sale bien parado: silencioso, con capacidad suficiente y muy fácil de limpiar. Es la apuesta más segura para un dormitorio o la habitación del bebé.",
    enlaceAfiliado: "https://www.amazon.es/dp/B0DQP1G2B2?tag=humisalud-21",
    comercio: "Amazon",
    fechaActualizacion: HOY,
    fuentes: [
      "Estudio interno HumiSalud (jun 2026)",
      "levoit.com ficha Dual 200S",
      "Amazon.es (21/07/2026)",
    ],
    datosPendientes: [],
  },
  {
    slug: "levoit-neoclassic-450s",
    nombre: "Levoit NeoClassic 450S",
    marca: "Levoit",
    modelo: "NeoClassic 450S",
    imagen: "https://m.media-amazon.com/images/I/61K9+jgiBQL._AC_SL1500_.jpg",
    precioOrientativo: "59,99 €",
    precioMin: 53.99,
    precioReferencia: 64.6,
    precioComprobadoEn: "2026-12-23",
    rango: "Medio",
    tecnologia: "Ultrasónico",
    capacidadL: 4.2,
    coberturaM2: 40,
    ruidoDb: 21, // 21 dB en modo Sueño (ficha Amazon.es y nota de prensa Levoit)
    autonomiaH: 42, // hasta 42 h en modo Sueño (ficha Amazon.es)
    valoracionEditorial: 85,
    idealPara: ["Dormitorios", "Habitaciones infantiles", "Uso nocturno continuo"],
    noRecomendadoPara: ["Salones grandes", "Quien no quiera usar agua destilada"],
    ventajas: [
      "21 dB en modo Sueño: de lo más silencioso que hemos fichado",
      "4,2 L y hasta 42 h seguidas sin rellenar",
      "Higrostato y modo automático para no pasarse de humedad de noche",
      "Piezas en contacto con el agua desmontables y aptas para lavavajillas",
    ],
    inconvenientes: [
      "Ultrasónico: con agua del grifo puede dejar polvo blanco",
      "Recién llegado a Amazon España, todavía sin reseñas propias",
      "Consumo en vatios no publicado por el fabricante",
    ],
    caracteristicas: [
      "Ultrasónico vapor frío, 270 ml/h",
      "Conectado (VeSync) con control por app y voz",
      "Top-fill 4,2 L con base desmontable",
    ],
    atributos: {
      control: {
        higrostato: true,
        modoAuto: true,
        wifiApp: true,
        asistentesVoz: ["Alexa", "Google"],
        temporizador: PEND,
        apagadoAutoSinAgua: PEND,
      },
      confort: {
        modoNoche: true,
        luzApagable: true,
        boquilla360: PEND,
        indicadorAgua: true,
        topFill: true,
      },
      mantenimiento: {
        filtroRequerido: false,
        bocaAncha: true,
        cartuchoAntical: PEND,
        autolimpieza: false,
        uvc: false,
      },
      extras: {
        aromaterapia: true,
        vaporCaliente: false,
        ionizador: false,
        consumoW: PEND,
      },
    },
    resumen:
      "El más silencioso del catálogo y, de momento, el que mejor encaja en un dormitorio: 21 dB, depósito para toda la noche y un higrostato que evita el error clásico de humidificar de más mientras duermes. Lleva poco en Amazon España, así que le falta el rodaje de opiniones que sí tiene el Dual 200S.",
    enlaceAfiliado: "https://www.amazon.es/dp/B0GXVQVRKC?tag=humisalud-21",
    comercio: "Amazon",
    fechaActualizacion: "2026-08-24",
    fuentes: [
      "Amazon.es ficha B0GXVQVRKC (24/08/2026)",
      "Levoit.com ficha NeoClassic 450S (24/08/2026)",
      "Nota de prensa Levoit gama NeoClassic (03/06/2026)",
    ],
    datosPendientes: [
      "Consumo en vatios",
      "Apagado automático por falta de agua (no consta en ficha)",
      "Temporizador físico (la app sí programa horarios)",
    ],
  },
  {
    slug: "levoit-neoclassic-650s",
    nombre: "Levoit NeoClassic 650S",
    marca: "Levoit",
    modelo: "NeoClassic 650S",
    imagen: "https://m.media-amazon.com/images/I/61y6dJyR31L._AC_SL1500_.jpg",
    precioOrientativo: "89,99 €",
    precioMin: 89.99,
    precioReferencia: 89.99,
    precioComprobadoEn: "2026-12-21",
    rango: "Medio",
    tecnologia: "Ultrasónico",
    capacidadL: 6.2,
    coberturaM2: 49.8,
    ruidoDb: 26, // ≤26 dB en nivel bajo y modo Sueño (ficha Amazon.es y levoit.com)
    autonomiaH: 62, // hasta 62 h en modo Sueño (nota de prensa Levoit 03/06/2026)
    valoracionEditorial: 86,
    idealPara: ["Salones", "Estancias grandes", "Quien no quiere rellenar cada día"],
    noRecomendadoPara: ["Quien busque vapor caliente", "Dormitorios muy pequeños"],
    ventajas: [
      "6,2 L y 320 ml/h: cubre casi 50 m² sin ir siempre al máximo",
      "26 dB: el conectado más silencioso que hemos fichado para salón",
      "Hasta 62 h seguidas sin rellenar",
      "Depósito y bandeja totalmente desmontables, sin rincones difíciles",
      "Modo automático con sensor de ±5 % y control por app y voz",
    ],
    inconvenientes: [
      "Solo vapor frío: no calienta el agua antes de nebulizar",
      "Levoit recomienda agua purificada o destilada para evitar polvo blanco",
      "Recién llegado a Amazon España, con pocas reseñas todavía",
    ],
    caracteristicas: [
      "Ultrasónico vapor frío, 320 ml/h",
      "Conectado (VeSync) con modo Escena inteligente",
      "Top-fill 6,2 L con depósito extraíble y bandeja desmontable",
      "Capa interna con iones de plata (dato de marca: 99,9 % hasta 28 días)",
      "Incluye esponja filtrante de agua y cepillo de limpieza",
    ],
    atributos: {
      control: {
        higrostato: true,
        modoAuto: true,
        wifiApp: true,
        asistentesVoz: PEND, // "control por app y voz", sin nombrar asistentes en la ficha
        temporizador: true,
        apagadoAutoSinAgua: PEND,
      },
      confort: {
        modoNoche: true,
        luzApagable: true,
        boquilla360: true,
        indicadorAgua: PEND,
        topFill: true,
      },
      mantenimiento: {
        filtroRequerido: false,
        bocaAncha: true,
        cartuchoAntical: PEND,
        autolimpieza: false,
        uvc: false,
      },
      extras: {
        aromaterapia: true,
        vaporCaliente: false,
        ionizador: false,
        consumoW: 30,
      },
    },
    resumen:
      "El hermano mayor del NeoClassic 450S, y el que de verdad tiene sentido en un salón: 6,2 L para casi 50 m², 62 horas sin rellenar y 26 dB. Cuesta 40 € menos que el Winix L500 y añade app y modo automático, pero renuncia al vapor caliente. Lo de los iones de plata lo dice Levoit citando un laboratorio externo; nosotros no lo hemos medido.",
    enlaceAfiliado: "https://www.amazon.es/dp/B0GXVZ4FXB?tag=humisalud-21",
    comercio: "Amazon",
    fechaActualizacion: "2026-09-07",
    fuentes: [
      "Amazon.es ficha B0GXVZ4FXB (07/09/2026)",
      "Levoit.com ficha NeoClassic 650S (07/09/2026)",
      "Nota de prensa Levoit gama NeoClassic (03/06/2026)",
    ],
    datosPendientes: [
      "Asistentes de voz concretos (la ficha solo dice «app y voz»)",
      "Apagado automático por falta de agua (no consta en ficha)",
      "Periodicidad de recambio de la esponja filtrante",
    ],
  },
  {
    slug: "levoit-oasismist-450s",
    nombre: "Levoit OasisMist 450S",
    marca: "Levoit",
    modelo: "OasisMist 450S (LV450S)",
    imagen: "https://levoit.es/cdn/shop/files/B0BSFX9YJ2.MAIN.png?v=1739784279&width=2000",
    precioOrientativo: "99,99 €",
    precioMin: 99.99,
    precioReferencia: 99.99,
    precioComprobadoEn: "2026-12-28",
    rango: "Alto",
    tecnologia: "Híbrido",
    capacidadL: 4.5,
    coberturaM2: 40,
    ruidoDb: 26, // 26 dB en niebla fría baja; sube a 41 dB con niebla caliente al máximo (levoit.com)
    autonomiaH: 45, // hasta 45 h en el nivel más bajo (levoit.es y ficha Amazon.es)
    valoracionEditorial: 85,
    idealPara: [
      "Dormitorios y salones medianos",
      "Invierno con calefacción",
      "Quien quiere vapor caliente sin renunciar a la app",
    ],
    noRecomendadoPara: ["Estancias de más de 40 m²", "Presupuesto ajustado"],
    ventajas: [
      "Único del catálogo que junta vapor caliente y frío con control por app",
      "4,5 L y hasta 45 h seguidas sin rellenar",
      "26 dB en niebla fría baja: apto para dormir",
      "Modo automático con higrostato integrado",
      "Top-fill con doble boquilla giratoria de 360 grados",
    ],
    inconvenientes: [
      "Con la niebla caliente al máximo sube a 41 dB, lejos de los 26 dB anunciados",
      "Ultrasónico: con agua del grifo puede dejar polvo blanco",
      "Cuesta 10 € más que el NeoClassic 650S, que tiene más depósito aunque no caliente",
    ],
    caracteristicas: [
      "Ultrasónico híbrido frío y caliente, 550 ml/h",
      "Conectado (VeSync) con modo automático y programación horaria",
      "Top-fill 4,5 L con luz nocturna personalizable",
      "Difusor de aceites esenciales integrado",
      "Incluye esponja filtrante de carbón para el agua",
    ],
    atributos: {
      control: {
        higrostato: true,
        modoAuto: true,
        wifiApp: true,
        asistentesVoz: PEND, // VeSync integra asistentes, pero la ficha no los nombra
        temporizador: true,
        apagadoAutoSinAgua: true,
      },
      confort: {
        modoNoche: true,
        luzApagable: true,
        boquilla360: true,
        indicadorAgua: PEND,
        topFill: true,
      },
      mantenimiento: {
        filtroRequerido: false,
        bocaAncha: true,
        cartuchoAntical: PEND,
        autolimpieza: false,
        uvc: false,
      },
      extras: {
        aromaterapia: true,
        vaporCaliente: true,
        ionizador: false,
        consumoW: PEND, // Levoit solo publica 280 W para la versión de 120 V
      },
    },
    resumen:
      "El único del catálogo que calienta el vapor y además se controla desde el móvil. Frente al Rowenta Aqua Boost, el otro híbrido de su tamaño, gana en casi todo lo medible: casi el doble de depósito, 45 h de autonomía frente a 15, cuatro decibelios menos y una app que el Rowenta no tiene. El pero es el de siempre en un ultrasónico: si usas agua del grifo acabarás viendo polvo blanco, y la niebla caliente al máximo se oye.",
    enlaceAfiliado: "https://www.amazon.es/dp/B0FZK91FS5?tag=humisalud-21",
    comercio: "Amazon",
    fechaActualizacion: "2026-10-19",
    fuentes: [
      "Levoit.es ficha LV450S (19/10/2026)",
      "Levoit.com ficha OasisMist 450S (19/10/2026)",
      "Amazon.es ficha B0FZK91FS5 (19/10/2026)",
    ],
    datosPendientes: [
      "Consumo en vatios de la versión europea (230 V)",
      "Precio exacto en Amazon.es (99,99 € es el PVP oficial de Levoit.es)",
      "Asistentes de voz concretos",
    ],
  },
  {
    slug: "levoit-superior-studio-450s",
    nombre: "Levoit Superior Studio 450S Smart",
    marca: "Levoit",
    modelo: "Superior Studio 450S Smart (LEH-S451S-WEU)",
    imagen: "https://m.media-amazon.com/images/I/71YPw6gsbxL._AC_SL1500_.jpg",
    precioOrientativo: "149,99 €",
    precioMin: 149.99,
    precioReferencia: 149.99,
    precioComprobadoEn: "2026-12-23",
    rango: "Premium",
    tecnologia: "Evaporativo",
    capacidadL: 4.5,
    coberturaM2: 55.7, // 600 ft² en la nota de prensa de Levoit; 55,7 m² en la ficha de Amazon.es
    ruidoDb: 19, // 19 dB(A) a la velocidad más baja del ventilador y 45 dB(A) a máxima potencia, medidos por Levoit a 1,5 m
    autonomiaH: 40, // 40 h a la velocidad mínima; 10 h a la máxima (nota de prensa Levoit)
    valoracionEditorial: 86,
    idealPara: [
      "Salones y dormitorios grandes de hasta 55 m²",
      "Zonas de agua dura, porque admite agua del grifo sin repartir polvo blanco",
      "Quien quiera un evaporativo con app y sin filtro de usar y tirar",
    ],
    noRecomendadoPara: [
      "Presupuesto ajustado: es el más caro del catálogo",
      "Quien necesite caudal alto durante muchas horas seguidas",
      "Quien busque vapor caliente",
    ],
    ventajas: [
      "400 ml/h para 55,7 m²: el evaporativo de mayor cobertura del catálogo, por delante de los 45 m² del Beurer LB 300 Plus y de los 30 m² del Xiaomi evaporativo",
      "19 dB(A) a la velocidad mínima del ventilador, la cifra declarada más baja de todo el catálogo",
      "Filtro de mecha lavable a máquina, con una vida declarada de hasta 2 años lavándolo una vez por semana",
      "Modo de descalcificación automático con ácido cítrico y secado posterior del filtro",
      "Depósito, soporte y marco del filtro desmontables y aptos para lavavajillas",
      "12 W de consumo, el más bajo del catálogo, y llenado superior",
    ],
    inconvenientes: [
      "149,99 €: nunca habíamos fichado nada tan caro",
      "Las 40 h de autonomía son a la velocidad mínima; a máxima potencia se queda en 10 h",
      "A máxima potencia sube a 45 dB(A), muy lejos de los 19 dB del modo tranquilo",
      "Los 2 años de filtro son un dato de Levoit y dependen de lavarlo cada semana",
      "Levoit no nombra asistentes de voz concretos: la nota de prensa solo habla de la app VeSync",
    ],
    caracteristicas: [
      "Evaporativo sin niebla, hasta 400 ml/h con agua del grifo",
      "Depósito de 4,5 L con llenado superior y mando a distancia",
      "Conectado (VeSync) con modo automático, modo Dormir y programación horaria",
      "Modo de descalcificación y piezas aptas para lavavajillas",
      "12 W de consumo, 23 x 23 x 40 cm y 2,76 kg",
    ],
    atributos: {
      control: {
        higrostato: true,
        modoAuto: true,
        wifiApp: true,
        asistentesVoz: PEND, // la nota de prensa solo nombra la app VeSync
        temporizador: true, // programación horaria desde la app
        apagadoAutoSinAgua: PEND,
      },
      confort: {
        modoNoche: true, // modo Dormir en la app
        luzApagable: PEND,
        boquilla360: false, // evaporativo: el aire sale por el aro superior, no hay boquilla
        indicadorAgua: true, // depósito translúcido con marcas MAX y MIN
        topFill: true,
      },
      mantenimiento: {
        filtroRequerido: true,
        filtroCosteAnualEur: PEND, // Levoit vende el recambio a 24,99 dólares en Estados Unidos; sin precio publicado en España
        bocaAncha: true,
        cartuchoAntical: false, // no hace falta: la cal queda retenida en el filtro de mecha
        autolimpieza: true,
        uvc: false,
      },
      extras: {
        aromaterapia: PEND,
        vaporCaliente: false,
        ionizador: false,
        consumoW: 12,
      },
    },
    resumen:
      "El evaporativo más grande que tenemos fichado y el que menos mantenimiento pide. Cubre 55,7 m² frente a los 45 m² del Beurer LB 300 Plus y los 20 a 30 m² del Xiaomi evaporativo, y a diferencia del Beurer se maneja desde el móvil. Lo que de verdad lo separa del resto es el filtro: en vez de cambiarlo cada seis meses como el Philips HU2716, se lava a máquina y Levoit le declara hasta dos años de vida. Suma un ciclo de descalcificación automático y piezas al lavavajillas, así que la limpieza deja de ser el motivo por el que estos aparatos acaban en un armario. El precio es el pero, porque 149,99 € es lo más caro que hemos puesto en el catálogo, y los 19 dB(A) y los dos años de filtro son cifras de Levoit, no medidas nuestras.",
    enlaceAfiliado: "https://www.amazon.es/dp/B0H4GDBB7Y?tag=humisalud-21",
    comercio: "Amazon",
    fechaActualizacion: "2026-12-23",
    fuentes: [
      "Amazon.es ficha B0H4GDBB7Y (23/12/2026)",
      "Nota de prensa de Levoit sobre el lanzamiento del Superior Studio Smart (03/06/2026)",
      "Levoit.com ficha Superior Studio Evaporative Humidifier (23/12/2026)",
    ],
    datosPendientes: [
      "Asistentes de voz concretos (la nota de prensa solo nombra la app VeSync)",
      "Precio del filtro de recambio en España: Levoit lo vende a 24,99 dólares en Estados Unidos",
      "Apagado automático por falta de agua",
      "Si la luz del depósito se puede apagar y si admite aceites esenciales",
      "Decibelios medidos por un tercero: los 19 y 45 dB(A) son datos de Levoit a 1,5 m",
    ],
  },
  {
    slug: "meaco-armin-680",
    nombre: "Meaco Armin 680",
    marca: "Meaco",
    modelo: "Armin 680",
    imagen: "https://m.media-amazon.com/images/I/61koY8lnYmL._AC_SL1500_.jpg",
    precioOrientativo: "223,49 €",
    precioMin: 223.49,
    precioReferencia: 223.49,
    precioComprobadoEn: "2026-12-28",
    rango: "Premium",
    tecnologia: "Evaporativo",
    capacidadL: 4.7,
    coberturaM2: 89, // dato de Meaco; el de mayor cobertura declarada del catálogo
    ruidoDb: 24, // 24 dB en modo nocturno; 35 dB en el intermedio y 44 dB en Turbo (ficha Amazon.es)
    autonomiaH: 7, // casi 7 h a máxima potencia (ETM Testmagazin); Meaco no publica la autonomía en modo nocturno
    valoracionEditorial: 86,
    idealPara: [
      "Salones abiertos y espacios de más de 50 m², donde el resto del catálogo se queda corto",
      "Zonas de agua dura, porque admite agua del grifo sin repartir polvo blanco",
      "Quien busque consumo bajo en un aparato encendido muchas horas",
    ],
    noRecomendadoPara: [
      "Presupuesto ajustado: es el más caro que hemos fichado",
      "Quien quiera control por app o asistentes de voz",
      "Quien no quiera cambiar almohadillas cada tres a seis meses",
      "Habitaciones pequeñas, donde sobra de largo",
    ],
    ventajas: [
      "ETM Testmagazin lo nombró vencedor y ganador del apartado de ahorro energético en su comparativo de seis humidificadores de marzo de 2026, con un 94,9 % y la nota «sehr gut»",
      "Hasta 89 m² y 680 ml/h declarados: la mayor cobertura y el mayor caudal de todo el catálogo",
      "En ese mismo test midieron entre 5,0 y 10,7 W, el consumo más bajo que hemos visto en un aparato de este tamaño",
      "24 dB en modo nocturno, por delante del Beurer LB 300 Plus y de los evaporativos de Philips y Xiaomi",
      "Depósito de 4,7 L apto para lavavajillas, con tres formas de llenarlo y nivel máximo visible desde cualquier ángulo",
      "Tres años de garantía, uno más de lo habitual en la categoría",
    ],
    inconvenientes: [
      "223,49 €, unos 70 € por encima del Levoit Superior Studio 450S, que hasta ahora era el más caro",
      "ETM midió unos 366 ml/h a máxima potencia, bastante por debajo de los 680 ml/h de la caja",
      "Las almohadillas se cambian cada tres a seis meses y el pack de dos cuesta 29,99 libras en la tienda británica de Meaco",
      "Sin wifi ni app, a diferencia del Dreo 713S o del Levoit NeoClassic 650S",
      "Casi 7 h de autonomía a máxima potencia: para una noche larga hay que bajar de velocidad",
      "El higrostato no baja del 40 %, así que no sirve para alergia a los ácaros si buscas quedarte por debajo",
    ],
    caracteristicas: [
      "Evaporativo sin niebla, hasta 680 ml/h declarados con agua del grifo",
      "Depósito de 4,7 L con almohadillas de evaporación dobles y esterilla Silvertex",
      "Higrostato ajustable del 40 % al 70 % y tres modos: Inteligente, Turbo y Nocturno",
      "Ruido de 24, 35 y 44 dB y consumo de 1,4, 5,6 y 11 W según el nivel",
      "34,3 x 28,5 x 33,8 cm y 4,2 kg, con pantalla digital táctil y apagado automático sin agua",
    ],
    atributos: {
      control: {
        higrostato: true,
        modoAuto: true, // modo Inteligente
        wifiApp: false, // la ficha de Meaco responde «No» a wifi y a app
        asistentesVoz: [],
        temporizador: PEND, // ni Meaco ni Amazon.es lo mencionan
        apagadoAutoSinAgua: true,
      },
      confort: {
        modoNoche: true,
        luzApagable: PEND,
        boquilla360: false, // evaporativo: el aire sale por la rejilla superior
        indicadorAgua: true, // ventana de nivel con marca MAX visible desde todos los ángulos
        topFill: true, // una de las tres formas de llenado es por la tapa superior
      },
      mantenimiento: {
        filtroRequerido: true,
        filtroCosteAnualEur: PEND, // el pack de dos almohadillas va a 29,99 libras y dura de 3 a 6 meses
        bocaAncha: true, // depósito extraíble y apto para lavavajillas
        cartuchoAntical: false, // no hace falta: la cal queda retenida en las almohadillas
        autolimpieza: false,
        uvc: false, // la higiene la fía a la esterilla Silvertex, no a luz UV
      },
      extras: {
        aromaterapia: PEND, // no consta en la ficha de Meaco ni en la de Amazon.es
        vaporCaliente: false,
        ionizador: false,
        consumoW: 11,
      },
    },
    resumen:
      "El evaporativo que estira el catálogo hasta donde no llegaba nadie: 89 m² declarados, frente a los 55,7 m² del Levoit Superior Studio 450S y los 51 m² del Dreo 713S. Es también el segundo aparato que tenemos analizado con una victoria en el comparativo de un laboratorio ajeno a la marca, porque ETM Testmagazin lo puso primero de seis en marzo de 2026 con un 94,9 %, por delante del Beurer LB 300 Plus. Admite agua del grifo, gasta entre 5 y 11 W y en modo nocturno se queda en 24 dB. Hay dos peros grandes. Cuesta 223,49 €, lo más caro que hemos puesto en el catálogo, y en ese mismo test midieron unos 366 ml/h a máxima potencia, la mitad de los 680 ml/h que anuncia la caja. Para un salón normal de 40 o 50 m² el Dreo 713S sigue saliendo mucho más a cuenta.",
    enlaceAfiliado: "https://www.amazon.es/dp/B0DHHHSDLJ?tag=humisalud-21",
    comercio: "Amazon",
    fechaActualizacion: "2026-12-28",
    fuentes: [
      "Amazon.es ficha B0DHHHSDLJ (28/12/2026)",
      "Meaco.com ficha Armin 680, apartado de especificaciones (28/12/2026)",
      "ETM Testmagazin, comparativo de seis humidificadores publicado el 27/02/2026, edición 03/2026 número 247",
      "Blog europeo de Meaco sobre el resultado del test de ETM (26/03/2026)",
      "Testberichte.de, recopilación de tests del Armin 680 con las medidas de ETM (28/12/2026)",
      "Beurer.com, nota de prensa con el 93,9 % del LB 300 Plus en ese mismo test (24/03/2026)",
    ],
    datosPendientes: [
      "Autonomía en modo nocturno: Meaco solo publica el caudal máximo y ETM midió casi 7 h a plena potencia",
      "Coste anual de las almohadillas en euros: el pack de dos está a 29,99 libras en la tienda británica y dura de 3 a 6 meses",
      "Temporizador programable (no consta en la ficha de Meaco ni en la de Amazon.es)",
      "Si admite aceites esenciales",
      "Si la pantalla se puede apagar del todo por la noche",
    ],
  },
  {
    slug: "philips-hu2716-nanocloud",
    nombre: "Philips HU2716 NanoCloud",
    marca: "Philips",
    modelo: "HU2716",
    imagen: "https://m.media-amazon.com/images/I/51ykV2xZIyL._AC_SL1500_.jpg",
    precioOrientativo: "~80 €–141 € según tienda/fecha",
    precioMin: 118.99,
    precioReferencia: 118.99,
    precioComprobadoEn: "2026-12-27",
    rango: "Alto",
    tecnologia: "Evaporativo",
    capacidadL: 2,
    coberturaM2: 32,
    ruidoDb: 34, // ficha técnica Philips (topten.eu)
    autonomiaH: 10, // 2 L ÷ 200 mL/h a máximo
    valoracionEditorial: 86,
    idealPara: ["Alergias", "Familias con bebés", "Hogares que rechazan polvo blanco"],
    noRecomendadoPara: ["Presupuesto ajustado", "Usuarios que no quieren cambiar filtro"],
    ventajas: [
      "Tecnología NanoCloud: no genera polvo blanco mineral",
      "Higiene superior frente a ultrasónicos",
      "Datos de marca: hasta 99% menos bacterias en el aire (fabricante)",
    ],
    inconvenientes: [
      "Filtro FY3446 con coste recurrente (vida útil recomendada hasta 6 meses)",
      "Precio fluctúa mucho entre tiendas",
    ],
    caracteristicas: [
      "Evaporativo con filtro NanoCloud",
      "Cobertura hasta ~32 m²",
      "Sin emisión visible de vapor",
    ],
    atributos: {
      control: {
        higrostato: true,
        modoAuto: true,
        wifiApp: false,
        asistentesVoz: [],
        temporizador: true,
        apagadoAutoSinAgua: true,
      },
      confort: {
        modoNoche: true,
        luzApagable: true,
        boquilla360: false,
        indicadorAgua: true,
        topFill: false,
      },
      mantenimiento: {
        filtroRequerido: true,
        filtroCosteAnualEur: 40,
        bocaAncha: true,
        cartuchoAntical: false,
        autolimpieza: false,
        uvc: false,
      },
      extras: {
        aromaterapia: false,
        vaporCaliente: false,
        ionizador: false,
        consumoW: 15,
      },
    },
    resumen:
      "Si lo tuyo es la higiene del aire y el precio te da igual, este es el que te recomendaríamos. Eso sí, las cifras antibacterianas que aparecen en su caja son del fabricante, y así te las contamos: como datos de marca, no como comprobación independiente.",
    enlaceAfiliado:
      "https://www.amazon.es/Philips-Serie-2000-HU2716-Humidificador/dp/B08LW4K16N?tag=humisalud-21",
    comercio: "Amazon",
    fechaActualizacion: HOY,
    fuentes: ["Philips.es (17/06/2026)", "idealo.es histórico"],
    datosPendientes: ["Autonomía oficial a velocidad mínima"],
  },
  {
    slug: "rowenta-aqua-perfect",
    nombre: "Rowenta Aqua Boost",
    marca: "Rowenta",
    modelo: "Aqua Boost HU4020",
    imagen: "https://m.media-amazon.com/images/I/51UWdCJgLsL._AC_SL1172_.jpg",
    precioOrientativo: "95,20 €",
    precioMin: 109,
    precioReferencia: 109,
    precioComprobadoEn: "2026-12-21",
    rango: "Alto",
    tecnologia: "Híbrido",
    capacidadL: 2.5,
    coberturaM2: 50,
    ruidoDb: 30, // ficha Amazon.es, 30 dBA a velocidad mínima
    autonomiaH: 15, // hasta 15h de funcionamiento (ficha Amazon.es)
    valoracionEditorial: 82,
    idealPara: ["Salones medianos-grandes", "Invierno con calefacción intensa"],
    noRecomendadoPara: ["Dormitorios pequeños", "Quien busca lo más barato"],
    ventajas: [
      "Modo auto con sensor de humedad",
      "Vapor frío y caliente",
      "Datos de marca: 99,9% de eliminación bacteriana (fabricante)",
    ],
    inconvenientes: ["Precio medio-alto", "Depósito más pequeño (2,5 L) que otros híbridos"],
    caracteristicas: ["Híbrido frío/caliente", "Sensor de humedad", "Depósito 2,5 L"],
    atributos: {
      control: {
        higrostato: true,
        modoAuto: true,
        wifiApp: false,
        asistentesVoz: [],
        temporizador: true,
        apagadoAutoSinAgua: true,
      },
      confort: {
        modoNoche: true,
        luzApagable: true,
        boquilla360: true,
        indicadorAgua: true,
        topFill: true,
      },
      mantenimiento: {
        filtroRequerido: false,
        bocaAncha: true,
        cartuchoAntical: true,
        autolimpieza: PEND,
        uvc: false,
      },
      extras: {
        aromaterapia: PEND,
        vaporCaliente: true,
        ionizador: false,
        consumoW: PEND,
      },
    },
    resumen:
      "Buena opción para un salón con la calefacción a tope todo el invierno. El 99,9% de eliminación bacteriana lo dice Rowenta, no nosotros.",
    enlaceAfiliado: "https://www.amazon.es/dp/B09C6JVGBR?tag=humisalud-21",
    comercio: "Amazon",
    fechaActualizacion: HOY,
    fuentes: ["Rowenta.es (17/06/2026)", "Amazon.es (21/07/2026)"],
    datosPendientes: [],
  },
  {
    slug: "xiaomi-smart-evaporative-humidifier-pro",
    nombre: "Xiaomi Smart Evaporative Humidifier Pro",
    marca: "Xiaomi",
    modelo: "Mijia Smart Evaporative Humidifier Pro (CJSJSQ06ZMZUE)",
    imagen: "https://m.media-amazon.com/images/I/6148d2MArUL._AC_SX679_.jpg",
    precioOrientativo: "no disponible",
    precioMin: 72.19,
    precioReferencia: 72.19,
    precioComprobadoEn: "2026-12-14",
    rango: "Alto",
    tecnologia: "Evaporativo",
    capacidadL: 5,
    coberturaM2: 30, // 20–30 m² recomendados (ficha Xiaomi)
    ruidoDb: 31, // 30,7 dB(A) en modo suspensión; a máxima potencia solo se publica un tope de 55 dB(A)
    autonomiaH: 20, // hasta 20 h seguidas en modo suspensión
    valoracionEditorial: 83,
    idealPara: [
      "Cuartos de bebé y dormitorios infantiles",
      "Zonas de agua dura",
      "Quien no quiere polvo blanco ni cargar con garrafas de agua destilada",
    ],
    noRecomendadoPara: [
      "Estancias de más de 30 m²",
      "Quien busque vapor caliente",
      "Quien no quiera cambiar un filtro una o dos veces al año",
    ],
    ventajas: [
      "Evaporativo: la cal se queda en el filtro y no acaba en forma de polvo blanco sobre los muebles",
      "5 L y 600 ml/h, frente a los 2 L y 200 ml/h del Philips HU2716",
      "30,7 dB(A) en modo suspensión y hasta 20 h seguidas sin rellenar",
      "Sensor de humedad con modo automático, ajustable entre el 40 % y el 70 % desde la app",
      "13 W de consumo, el más bajo del catálogo",
      "Filtro antibacteriano lavable, con una vida declarada de 6 a 12 meses",
    ],
    inconvenientes: [
      "Los 30,7 dB son los del modo suspensión; Xiaomi no publica el ruido a máxima potencia más allá de un tope de 55 dB(A)",
      "Cubre de 20 a 30 m², bastante menos que los conectados de salón",
      "El filtro de repuesto cuesta unos 26 € y hay que cambiarlo una o dos veces al año",
      "En Amazon España la venta ha ido pasando por vendedores externos, mientras que en PcComponentes y en la tienda oficial de Xiaomi hay venta directa",
    ],
    caracteristicas: [
      "Evaporativo sin niebla, 600 ml/h",
      "Depósito de 5 L con filtro antibacteriano 3D lavable",
      "Conectado (app Xiaomi Home) con modo de humedad constante del 40 % al 70 %",
      "13 W de consumo (ficha oficial)",
      "Versión europea CJSJSQ06ZMZUE / BHR082TEU",
    ],
    atributos: {
      control: {
        higrostato: true,
        modoAuto: true,
        wifiApp: true,
        asistentesVoz: PEND, // la ficha europea solo nombra la app Xiaomi Home
        temporizador: true, // programación horaria desde la app
        apagadoAutoSinAgua: PEND,
      },
      confort: {
        modoNoche: true,
        luzApagable: PEND,
        boquilla360: false, // no tiene boquilla: la salida es el aro superior
        indicadorAgua: PEND,
        topFill: PEND,
      },
      mantenimiento: {
        filtroRequerido: true,
        bocaAncha: PEND,
        cartuchoAntical: false, // no hace falta: la cal queda retenida en el filtro
        autolimpieza: PEND,
        uvc: false, // la higiene la fía a un módulo de iones de plata, no a luz UV
      },
      extras: {
        aromaterapia: PEND,
        vaporCaliente: false,
        ionizador: false,
        consumoW: 13,
      },
    },
    resumen:
      "El segundo evaporativo del catálogo y el que mejor encaja si el agua de tu zona es dura. Al evaporar el agua en un filtro en vez de pulverizarla, no reparte minerales por la habitación, que es justo lo que se busca en el cuarto de un bebé sin tener que comprar garrafas de agua destilada. Frente al Philips HU2716, el otro evaporativo que analizamos, pasa de 2 a 5 L de depósito y de 200 a 600 ml/h, y baja de 34 a 30,7 dB en modo suspensión. A cambio cubre menos superficie, de 20 a 30 m², y el filtro de repuesto cuesta unos 26 €.",
    enlaceAfiliado: "https://www.amazon.es/dp/B0G6G6RXZW?tag=humisalud-21",
    comercio: "Amazon",
    fechaActualizacion: "2026-11-23",
    fuentes: [
      "PcComponentes, ficha Mijia Smart Evaporative Humidifier Pro 5L (23/11/2026)",
      "Batna24, ficha Mijia Smart Evaporative Humidifier Pro EU (23/11/2026)",
      "tuxiaomi.es, ficha Mijia Smart Evaporative Humidifier Pro (23/11/2026)",
      "Análisis HumiSalud del lanzamiento en España (21/07/2026)",
    ],
    datosPendientes: [
      "Precio exacto en Amazon.es: los 99,99 € son el PVP oficial de Xiaomi y los 91,36 € el precio de PcComponentes; la ficha de Amazon.es responde 503 y no se pudo leer",
      "Decibelios a máxima potencia",
      "Asistentes de voz compatibles en la versión europea",
      "Apagado automático por falta de agua",
      "Rellenado superior e indicador de nivel de agua (no constan en las fichas consultadas)",
      "Coste anual del filtro: el recambio está a 26,15 € y la vida declarada va de 6 a 12 meses",
    ],
  },
  {
    slug: "xiaomi-smart-humidifier-2",
    nombre: "Xiaomi Smart Humidifier 2",
    marca: "Xiaomi",
    modelo: "Smart Humidifier 2",
    imagen: "https://m.media-amazon.com/images/I/41OWTeKQRqL._AC_SL1500_.jpg",
    precioOrientativo: "no disponible",
    precioMin: 43.31,
    precioReferencia: 54.99,
    precioComprobadoEn: "2026-11-23",
    rango: "Medio",
    tecnologia: "UV-C",
    capacidadL: 4.5,
    coberturaM2: 32,
    ruidoDb: 38, // ≤38 dB(A) ficha oficial (32 dB en modo silencio)
    autonomiaH: 13, // 4,5 L ÷ 350 mL/h a máximo (mi.com)
    valoracionEditorial: 80,
    idealPara: ["Usuarios de domótica Xiaomi", "Salones medianos"],
    noRecomendadoPara: ["Quien no usa apps", "Dormitorio infantil sin supervisión"],
    ventajas: [
      "Lámpara UV-C: dato de marca de 99,9% de eliminación bacteriana",
      "Integración Mi Home / Google / Alexa",
      "Precio competitivo dentro de los conectados",
    ],
    inconvenientes: ["Requiere app", "Mantenimiento estricto para que la UV-C tenga efecto"],
    caracteristicas: ["Ultrasónico con UV-C", "Conectado", "4,5 L"],
    atributos: {
      control: {
        higrostato: true,
        modoAuto: true,
        wifiApp: true,
        asistentesVoz: ["Alexa", "Google"],
        temporizador: true,
        apagadoAutoSinAgua: true,
      },
      confort: {
        modoNoche: true,
        luzApagable: true,
        boquilla360: true,
        indicadorAgua: true,
        topFill: true,
      },
      mantenimiento: {
        filtroRequerido: false,
        bocaAncha: true,
        cartuchoAntical: false,
        autolimpieza: false,
        uvc: true,
      },
      extras: {
        aromaterapia: false,
        vaporCaliente: false,
        ionizador: false,
        consumoW: 32,
      },
    },
    resumen:
      "Un conectado con buena relación calidad-precio, sobre todo si ya tienes cacharros Xiaomi por casa. La eficacia de la luz UV-C es un dato de fabricante y, sobre todo, depende de que limpies el depósito como toca.",
    enlaceAfiliado:
      "https://www.amazon.es/Xiaomi-Smart-Humidifier-Capacidad-autom%C3%A1tico/dp/B0BC9SDP8Z?tag=humisalud-21",
    comercio: "Amazon",
    fechaActualizacion: HOY,
    fuentes: ["Mi.com (17/06/2026)"],
    datosPendientes: ["Precio observado"],
  },
  {
    slug: "winix-l500",
    nombre: "Winix L500",
    marca: "Winix",
    modelo: "L500",
    imagen: "https://m.media-amazon.com/images/I/6165FnG-kfL._AC_SL1500_.jpg",
    precioOrientativo: "no disponible",
    precioMin: 129,
    precioReferencia: 129,
    precioComprobadoEn: "2026-09-07",
    rango: "Alto",
    tecnologia: "Híbrido",
    capacidadL: 7.5,
    coberturaM2: 50, // 50 m² según el propio título de la ficha oficial en Amazon.es
    ruidoDb: 30, // ≤30 dB nivel máx. (specs Winix)
    autonomiaH: 18, // 7,5 L ÷ 400 mL/h a máximo
    valoracionEditorial: 81,
    idealPara: ["Estancias grandes", "Lofts", "Familias numerosas"],
    noRecomendadoPara: ["Dormitorios pequeños", "Espacios reducidos"],
    ventajas: ["Depósito 7,5 L de gran autonomía", "Vapor frío y caliente"],
    inconvenientes: ["Tamaño considerable", "Sin app ni modo automático programable"],
    caracteristicas: ["Ultrasónico frío + caliente", "7,5 L", "Cobertura amplia"],
    atributos: {
      control: {
        higrostato: true,
        modoAuto: true,
        wifiApp: false,
        asistentesVoz: [],
        temporizador: true,
        apagadoAutoSinAgua: true,
      },
      confort: {
        modoNoche: true,
        luzApagable: true,
        boquilla360: true,
        indicadorAgua: true,
        topFill: true,
      },
      mantenimiento: {
        filtroRequerido: false,
        bocaAncha: true,
        cartuchoAntical: PEND,
        autolimpieza: PEND,
        uvc: false,
      },
      extras: {
        aromaterapia: PEND,
        vaporCaliente: true,
        ionizador: false,
        consumoW: PEND,
      },
    },
    resumen:
      "Para espacios grandes en los que la mayoría de modelos se quedan cortos, y el único del catálogo que combina 7,5 L con vapor caliente. Si no necesitas calentar el vapor, el NeoClassic 650S hace lo mismo por 40 € menos y encima con app.",
    enlaceAfiliado:
      "https://www.amazon.es/Winix-Humidificador-Ultras%C3%B3nico-silencioso-humidificaci%C3%B3n/dp/B08PBZ9KH3?tag=humisalud-21",
    comercio: "Amazon",
    fechaActualizacion: "2026-09-07",
    fuentes: ["Estudio HumiSalud jun 2026", "Amazon.es ficha B08PBZ9KH3 (07/09/2026)"],
    datosPendientes: [],
  },
];

export const getProducto = (slug: string) => productos.find((p) => p.slug === slug);

/** Un producto está disponible salvo que su precioOrientativo esté marcado
 * "no disponible" (la tarea de precios lo actualiza). "DATO_PENDIENTE" NO es
 * agotado (precio sin confirmar). Los agotados se ocultan solos de listados,
 * comparativas y ofertas hasta que vuelvan a stock o se sustituyan. */
export const isDisponible = (p: Producto): boolean =>
  !p.precioOrientativo.toLowerCase().includes("no disponible");

export interface Oferta {
  producto: Producto;
  descuentoPercent: number;
}

/** Productos cuyo precioMin actual es menor que su precioReferencia — ofertas activas detectadas por la revisión diaria. */
export const getOfertas = (): Oferta[] => {
  return productos
    .filter((p) => p.precioReferencia && p.precioMin && isDisponible(p))
    .map((p) => {
      const actual = p.precioMin!;
      const referencia = p.precioReferencia!;
      const descuentoPercent =
        referencia > 0 ? Math.round(((referencia - actual) / referencia) * 100) : 0;
      return { producto: p, descuentoPercent };
    })
    .filter((o) => o.descuentoPercent >= 5)
    .sort((a, b) => b.descuentoPercent - a.descuentoPercent);
};

export const mejoresPorCategoria = {
  general: "levoit-dual-200s",
  calidadPrecio: "cecotec-pure-aroma-300-yang",
  economico: "cecotec-pure-aroma-300-yang",
  bebe: "philips-hu2716-nanocloud",
  dormitorioSilencioso: "levoit-superior-studio-450s",
  alergias: "philips-hu2716-nanocloud",
  salon: "levoit-superior-studio-450s",
  inteligente: "levoit-dual-200s",
  estanciasGrandes: "levoit-superior-studio-450s",
} as const;
