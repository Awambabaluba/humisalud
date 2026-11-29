import { Link } from "@tanstack/react-router";
import { productos, isDisponible, type Producto } from "@/data/products";

/** Mismos supuestos que la calculadora de arriba (CostTable) por defecto. */
export const HORAS_DIA = 8;
export const EUR_KWH = 0.18;

export interface FilaConsumo {
  p: Producto;
  w: number;
  eurMes: number;
}

/**
 * Consumo de los humidificadores del catálogo que tienen el dato en vatios
 * (`atributos.extras.consumoW`, del fabricante). Los que lo tienen pendiente
 * no salen: mejor una fila menos que una cifra inventada.
 */
export function filasConsumo(): FilaConsumo[] {
  return productos
    .filter(isDisponible)
    .flatMap((p) => {
      const w = p.atributos?.extras.consumoW;
      return typeof w === "number" && w > 0
        ? [{ p, w, eurMes: (w * HORAS_DIA * 30 * EUR_KWH) / 1000 }]
        : [];
    })
    .sort((a, b) => a.w - b.w);
}

const eur = (n: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

/**
 * Tabla "lo que gasta cada modelo que hemos analizado". Es el dato propio de la
 * página: la respuesta genérica ("unos 30 W") ya la da Google en el resultado;
 * esto no, y lleva a cada ficha.
 */
export function ConsumoModelos() {
  const filas = filasConsumo();
  if (!filas.length) return null;
  return (
    <section className="mt-14 max-w-3xl">
      <h2 className="font-display text-2xl font-semibold">
        Lo que gasta cada humidificador que hemos analizado
      </h2>
      <p className="mt-3 text-base text-muted-foreground">
        Potencia del fabricante en el modo de niebla fría y gasto con {HORAS_DIA} horas al día a{" "}
        {EUR_KWH.toFixed(2).replace(".", ",")} €/kWh. Ordenados del que menos gasta al que más.
      </p>
      <div className="mt-5 overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-secondary text-left">
            <tr>
              <th className="px-4 py-2 font-medium">Modelo</th>
              <th className="px-4 py-2 font-medium">Tecnología</th>
              <th className="px-4 py-2 font-medium text-right">Potencia</th>
              <th className="px-4 py-2 font-medium text-right">Gasto al mes</th>
            </tr>
          </thead>
          <tbody>
            {filas.map(({ p, w, eurMes }) => (
              <tr key={p.slug} className="border-t border-border">
                <td className="px-4 py-2">
                  <Link
                    to="/producto/$slug"
                    params={{ slug: p.slug }}
                    className="text-primary hover:underline"
                  >
                    {p.nombre}
                  </Link>
                </td>
                <td className="px-4 py-2 text-muted-foreground">{p.tecnologia}</td>
                <td className="px-4 py-2 text-right tabular-nums">{w} W</td>
                <td className="px-4 py-2 text-right tabular-nums font-medium">{eur(eurMes)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Los híbridos se miden en niebla fría: con la caliente encendida suben a cientos de vatios.
      </p>
    </section>
  );
}
