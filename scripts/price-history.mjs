// Historial de precios de HumiSalud a partir del propio git.
//
// La rutina semanal (scripts/run-check-prices.bat) commitea cada lunes
// src/data/products.ts con `precioMin` y `precioComprobadoEn` recién leídos de
// Amazon. Ese rastro es un dato propio que nadie más tiene: este script recorre
// todas las versiones del fichero, saca de cada producto el par
// (precioComprobadoEn -> precioMin) y lo vuelca en src/data/price-history.json,
// que la ficha pinta como "¿Buen momento para comprarlo?".
//
// Reglas de lectura (mismo criterio que scripts/price-history.mjs de AspiraBot):
// - Se acota al array `productos` (entre `export const productos` y
//   `export const getProducto`).
// - La clave es la fecha de comprobación, no la del commit.
// - Si dos versiones dan precios distintos para la misma fecha, gana la más
//   reciente (correcciones manuales posteriores pisan al dato malo).
// - Solo cuenta desde DESDE (24/08/2026): hasta el 23/08 el lector asignaba a
//   veces a un producto el precio de OTRO (commit 036be7f lo arregló).
//
// Uso: node scripts/price-history.mjs [--check]
//   --check  no escribe; sale con 1 si el JSON versionado está desfasado.
// Lo lanza la rutina semanal después del commit de precios.

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = resolve(fileURLToPath(import.meta.url), "..");
const ROOT = resolve(__dirname, "..");
const FICHERO = "src/data/products.ts";
const SALIDA = join(ROOT, "src", "data", "price-history.json");
const DESDE = "2026-08-24";
const CHECK = process.argv.includes("--check");

const git = (args) =>
  execFileSync("git", args, { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });

/** Extrae {slug, precio, fecha} de cada producto de una versión del fichero. */
export function leerProductos(fuente) {
  const texto = fuente.replace(/\r/g, "");
  const ini = texto.indexOf("export const productos");
  if (ini === -1) return [];
  const fin = texto.indexOf("export const getProducto", ini);
  if (fin === -1) return [];
  const zona = texto.slice(ini, fin);
  const marcas = [...zona.matchAll(/\bslug:\s*"([a-z0-9-]+)"/g)];
  return marcas.map((m, i) => {
    const bloque = zona.slice(m.index, i + 1 < marcas.length ? marcas[i + 1].index : zona.length);
    const precio = bloque.match(/\bprecioMin:\s*([\d.]+)/);
    const fecha = bloque.match(/\bprecioComprobadoEn:\s*"([^"]*)"/);
    return {
      slug: m[1],
      precio: precio ? parseFloat(precio[1]) : null,
      fecha: fecha ? fecha[1] : null,
    };
  });
}

function construir() {
  const commits = git(["log", "--reverse", "--format=%H", "--", FICHERO])
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  /** @type {Map<string, Map<string, number>>} slug -> (fecha -> precio) */
  const series = new Map();
  for (const sha of commits) {
    let fuente;
    try {
      fuente = git(["show", `${sha}:${FICHERO}`]);
    } catch {
      continue;
    }
    for (const p of leerProductos(fuente)) {
      if (!p.fecha || !/^\d{4}-\d{2}-\d{2}$/.test(p.fecha) || p.fecha < DESDE) continue;
      if (!Number.isFinite(p.precio) || p.precio <= 0) continue;
      if (!series.has(p.slug)) series.set(p.slug, new Map());
      series.get(p.slug).set(p.fecha, p.precio);
    }
  }

  const productos = {};
  for (const slug of [...series.keys()].sort()) {
    productos[slug] = [...series.get(slug).entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, price]) => ({ date, price }));
  }
  return {
    _info:
      "Generado por scripts/price-history.mjs a partir del git de src/data/products.ts. " +
      "Son las comprobaciones semanales de precio de HumiSalud en Amazon.es, no datos de Amazon. No editar a mano.",
    desde: DESDE,
    productos,
  };
}

const datos = construir();
const json = JSON.stringify(datos, null, 2) + "\n";

if (CHECK) {
  const actual = existsSync(SALIDA) ? readFileSync(SALIDA, "utf8").replace(/\r/g, "") : "";
  if (actual !== json) {
    console.error("price-history.json está desfasado: ejecuta node scripts/price-history.mjs");
    process.exit(1);
  }
  console.log("price-history.json al día.");
} else {
  writeFileSync(SALIDA, json, "utf8");
  const ids = Object.keys(datos.productos);
  console.log(`OK ${ids.length} productos con historial.`);
  for (const id of ids) {
    const s = datos.productos[id];
    console.log(`  ${id}: ${s.length} puntos (${s[0].date} -> ${s[s.length - 1].date})`);
  }
}
