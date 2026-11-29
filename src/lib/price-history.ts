import historial from "@/data/price-history.json";

/**
 * Historial de precio propio de HumiSalud.
 *
 * Sale de src/data/price-history.json, que genera scripts/price-history.mjs
 * recorriendo el git de products.ts (la rutina semanal lo regenera después de
 * cada commit de precios). Cada punto es un precio que leímos en Amazon.es con
 * su fecha de comprobación.
 */
export interface PuntoPrecio {
  date: string; // ISO yyyy-mm-dd
  price: number;
}

export interface ResumenHistorial {
  puntos: PuntoPrecio[];
  primero: PuntoPrecio;
  min: PuntoPrecio;
  max: PuntoPrecio;
}

/** Con menos comprobaciones no hay historia que contar. */
export const MIN_PUNTOS = 3;

const datos = historial as { productos: Record<string, PuntoPrecio[]> };

export function getHistorial(slug: string): ResumenHistorial | null {
  const puntos = datos.productos[slug];
  if (!puntos || puntos.length < MIN_PUNTOS) return null;
  // Ante empate, el mínimo y el máximo más recientes.
  const min = puntos.reduce((a, b) => (b.price <= a.price ? b : a));
  const max = puntos.reduce((a, b) => (b.price >= a.price ? b : a));
  return { puntos, primero: puntos[0], min, max };
}

/** 49.9 -> "49,90 €"; 129 -> "129 €". */
export function euros(n: number): string {
  return (
    n.toLocaleString("es-ES", {
      minimumFractionDigits: n % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    }) + " €"
  );
}

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

/** "2026-10-19" -> "19 oct 2026" (sin depender de la zona horaria). */
export function fecha(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MESES[m - 1]} ${y}`;
}

export type NivelMomento = "minimo" | "cerca" | "alto";

/** Margen sobre el mínimo dentro del cual decimos "cerca del mínimo". */
export const MARGEN_CERCA = 0.05;

/**
 * "¿Es buen momento para comprarlo?": compara el precio de hoy con lo que
 * hemos visto nosotros. No promete que vaya a bajar ni a subir.
 */
export function momentoDeCompra(
  h: ResumenHistorial | null,
  actual: number | undefined,
): { nivel: NivelMomento; titulo: string; detalle: string } | null {
  if (!h || typeof actual !== "number" || !Number.isFinite(actual) || actual <= 0) return null;
  const desde = fecha(h.primero.date);
  if (actual <= h.min.price) {
    return {
      nivel: "minimo",
      titulo: "Está en el precio más bajo que hemos visto",
      detalle: `Lo comprobamos cada semana desde el ${desde} y nunca ha estado más barato.`,
    };
  }
  const diff = Math.round((actual - h.min.price) * 100) / 100;
  const pct = Math.round((diff / h.min.price) * 100);
  const cuando = `${euros(h.min.price)} el ${fecha(h.min.date)}`;
  if (actual <= h.min.price * (1 + MARGEN_CERCA)) {
    return {
      nivel: "cerca",
      titulo: `Cerca de su mínimo: ${euros(diff)} por encima`,
      detalle: `El más bajo que hemos visto fue ${cuando} (lo seguimos desde el ${desde}).`,
    };
  }
  return {
    nivel: "alto",
    titulo: `Hoy está ${euros(diff)} (${pct} %) por encima de su mínimo`,
    detalle: `Lo hemos visto a ${cuando}. Si no tienes prisa, puede compensar esperar.`,
  };
}
