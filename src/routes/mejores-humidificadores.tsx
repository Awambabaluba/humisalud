import { createFileRoute, Link } from "@tanstack/react-router";
import { productos, mejoresPorCategoria, getProducto } from "@/data/products";
import { ProductCard } from "@/components/site/ProductCard";
import { ComparisonTable } from "@/components/site/ComparisonTable";
import { AffiliateDisclosure } from "@/components/site/AffiliateDisclosure";
import { FAQ } from "@/components/site/FAQ";
import { MethodologyBlock } from "@/components/site/MethodologyBlock";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { getBlogPost } from "@/data/blog";
import { filasConsumo } from "@/components/site/ConsumoModelos";
import { ArrowRight } from "lucide-react";

// 01/12/2026: Search Console (1/9-28/11) da posición 10 en «mejores
// humidificadores 2026» pero 35-61 en «comparativa humidificadores» y «cuál es
// el mejor humidificador». El título y la descripción nombran ahora las dos
// búsquedas. Sin «| HumiSalud» para no pasar de 60 caracteres.
const TITLE = "Mejores humidificadores 2026: comparativa y cuál elegir";
const DESC =
  "¿Cuál es el mejor humidificador? Comparativa 2026 por uso: dormitorio, bebé, salón y alergias, con precio comprobado, ruido en dB y gasto de luz.";

const num = (n: number) => n.toLocaleString("es-ES");
const eur = (n: number) =>
  n.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

export const Route = createFileRoute("/mejores-humidificadores")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: `${TITLE} | HumiSalud` },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://humisalud.com/mejores-humidificadores" },
    ],
    links: [{ rel: "canonical", href: "https://humisalud.com/mejores-humidificadores" }],
  }),
  component: Ranking,
});

function Ranking() {
  const slots: { key: keyof typeof mejoresPorCategoria; titulo: string; bajada: string }[] = [
    {
      key: "general",
      titulo: "Mejor en general",
      bajada:
        "El que recomendaríamos a casi cualquiera que entra por la puerta sin tener claro lo que quiere.",
    },
    {
      key: "calidadPrecio",
      titulo: "Mejor calidad-precio",
      bajada: "El que mejor equilibra prestaciones, autonomía y lo que te van a cobrar.",
    },
    {
      key: "economico",
      titulo: "Mejor barato",
      bajada:
        "Menos de 35 € para habitaciones pequeñas o si solo lo vas a encender de vez en cuando.",
    },
    {
      key: "bebe",
      titulo: "Mejor para bebé",
      bajada: "Silencioso, vapor frío y fácil de rellenar sin sustos.",
    },
    {
      key: "dormitorioSilencioso",
      titulo: "Mejor para dormir",
      bajada: "Por debajo de 35 dB y con depósito para aguantar toda la noche.",
    },
    {
      key: "alergias",
      titulo: "Mejor para alergias",
      bajada: "Evaporativos: nada de polvo blanco por toda la habitación.",
    },
    {
      key: "salon",
      titulo: "Mejor para el salón",
      bajada: "Caudal alto y modo automático para espacios de estar.",
    },
    {
      key: "inteligente",
      titulo: "Mejor conectado",
      bajada: "Con app, asistente de voz y automatizaciones.",
    },
    {
      key: "estanciasGrandes",
      titulo: "Mejor para espacios grandes",
      bajada: "Depósito XL para más de 40 m².",
    },
  ];

  // Respuesta directa a «¿cuál es el mejor humidificador?», sacada de los
  // mismos elegidos del ranking: si cambia un elegido, cambia la respuesta.
  const elegido = (k: keyof typeof mejoresPorCategoria) => getProducto(mejoresPorCategoria[k]);
  const ruidoMinimo = Math.min(
    ...productos.flatMap((p) => (typeof p.ruidoDb === "number" ? [p.ruidoDb] : [])),
  );
  const dorm = elegido("dormitorioSilencioso");
  const bebe = elegido("bebe");
  const salon = elegido("salon");
  const alergias = elegido("alergias");
  const general = elegido("general");
  const barato = elegido("economico");
  const respuestas = [
    {
      uso: "Para dormir",
      p: dorm,
      por:
        dorm && typeof dorm.ruidoDb === "number"
          ? `${num(dorm.ruidoDb)} dB en su modo más bajo${dorm.ruidoDb === ruidoMinimo ? ", el más silencioso que hemos fichado" : ""}`
          : "",
    },
    {
      uso: "Para el cuarto del bebé",
      p: bebe,
      por:
        bebe?.tecnologia === "Evaporativo"
          ? "evaporativo de vapor frío, sin polvo blanco y difícil de pasar de humedad"
          : "",
    },
    {
      uso: "Para un salón grande",
      p: salon,
      por:
        salon && typeof salon.coberturaM2 === "number" && typeof salon.capacidadL === "number"
          ? `hasta ${num(salon.coberturaM2)} m² y ${num(salon.capacidadL)} L de depósito`
          : "",
    },
    {
      uso: "Con alergias o agua dura",
      p: alergias,
      por: alergias?.tecnologia === "Evaporativo" ? "evaporativo, no suelta polvo blanco" : "",
    },
    {
      uso: "Si quieres uno que encaje en casi cualquier casa",
      p: general,
      por: "el que recomendaríamos sin conocer tu caso",
    },
    {
      uso: "Con poco presupuesto",
      p: barato,
      por:
        barato && typeof barato.coberturaM2 === "number"
          ? `para habitaciones pequeñas, de hasta ${num(barato.coberturaM2)} m²`
          : "",
    },
  ].flatMap((r) => (r.p ? [{ ...r, p: r.p }] : []));

  const consumo = filasConsumo();
  const gastoMin = consumo.length ? Math.min(...consumo.map((f) => f.eurMes)) : 0;
  const gastoMax = consumo.length ? Math.max(...consumo.map((f) => f.eurMes)) : 0;

  return (
    <article className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
      <Breadcrumbs
        items={[{ to: "/", label: "Inicio" }, { label: "Mejores humidificadores 2026" }]}
      />
      <header className="mt-6">
        <p className="text-xs uppercase tracking-[0.18em] text-primary font-medium">
          Ranking · Edición 2026
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight">
          Los mejores humidificadores de 2026: comparativa por habitación
        </h1>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          Selección basada en fichas técnicas oficiales, reseñas verificadas y nuestra rúbrica
          (cuántos m² cubren, cuánto cuestan de tener encendidos, ruido y facilidad de limpieza).
          Ranking revisado en diciembre de 2026. Cada ficha indica el día en que comprobamos su
          precio.
        </p>
      </header>

      <section className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold">¿Cuál es el mejor humidificador?</h2>
        <p className="mt-3 text-base leading-relaxed">
          Depende de dónde lo vayas a poner. Esta es nuestra respuesta corta por uso, y debajo
          tienes la comparativa completa con todos los modelos.
        </p>
        <ul className="mt-5 space-y-3 text-base leading-relaxed">
          {respuestas.map(({ uso, p, por }) => (
            <li key={uso}>
              <span className="font-semibold">{uso}:</span>{" "}
              <Link
                to="/producto/$slug"
                params={{ slug: p.slug }}
                className="underline underline-offset-4 text-primary"
              >
                {p.nombre}
              </Link>
              {por && `, ${por}`}.
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-muted-foreground">
          ¿No sabes qué tamaño necesitas? La{" "}
          <Link to="/calculadora" className="underline underline-offset-4 text-primary">
            calculadora
          </Link>{" "}
          te lo dice con los m² de tu habitación.
        </p>
      </section>

      <div className="mt-8">
        <AffiliateDisclosure />
      </div>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">Comparativa rápida</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Todos los modelos del ranking, uno al lado del otro.
        </p>
        <div className="mt-5">
          <ComparisonTable productos={productos} />
        </div>
      </section>

      {slots.map(({ key, titulo, bajada }) => {
        const p = getProducto(mejoresPorCategoria[key]);
        if (!p) return null;
        return (
          <section key={key} className="mt-14">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">{titulo}</p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold">{p.nombre}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{bajada}</p>
            <div className="mt-5 grid gap-6 md:grid-cols-[1.2fr_1fr] items-start">
              <div className="space-y-4">
                <p className="text-base leading-relaxed">{p.resumen}</p>
                <div>
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Por qué está aquí
                  </h3>
                  <ul className="mt-2 list-disc pl-5 text-sm space-y-1">
                    {p.ventajas.slice(0, 3).map((v) => (
                      <li key={v}>{v}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    A quién le encaja
                  </h3>
                  <p className="mt-2 text-sm">{p.idealPara.join(" · ")}</p>
                </div>
                {p.datosPendientes && p.datosPendientes.length > 0 && (
                  <p className="text-xs text-muted-foreground">
                    Aún por confirmar: {p.datosPendientes.join(", ")}.
                  </p>
                )}
              </div>
              <ProductCard producto={p} highlight />
            </div>
          </section>
        );
      })}

      <section className="mt-16">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold">Cómo elegir el tuyo</h2>
        <p className="mt-3 text-base text-muted-foreground">
          Tres preguntas que lo resuelven casi todo: cuántos m² tiene la habitación, cuánto ruido
          aguantas y si te hace falta vapor caliente. Si te quedas a medias, el{" "}
          <Link to="/selector" className="underline underline-offset-4 text-primary">
            selector
          </Link>{" "}
          te lleva de la mano.
        </p>
        <div className="mt-6">
          <MethodologyBlock compact />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold">Para profundizar antes de decidir</h2>
        <p className="mt-3 text-base text-muted-foreground">
          Si el ranking te sabe a poco, estos artículos del blog explican el porqué de casi todo lo
          de arriba.
        </p>
        <ul className="mt-5 space-y-3">
          {[
            "levoit-dual-200s-vs-neoclassic-450s",
            "evaporativo-vs-ultrasonico-cual-elegir",
            "humedad-ideal-en-casa-2026",
            "fiebre-del-humidificador-prevencion",
          ]
            .map((slug) => getBlogPost(slug))
            .filter((p): p is NonNullable<typeof p> => Boolean(p))
            .map((p) => (
              <li key={p.slug}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group flex items-start gap-3 rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/40"
                >
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                  <span>
                    <span className="font-display text-base font-semibold">{p.titulo}</span>
                    <span className="mt-1 block text-sm text-muted-foreground line-clamp-2">
                      {p.resumen}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <section className="mt-16">
        <FAQ
          items={[
            {
              q: "¿Cuál es el mejor humidificador?",
              a: `Depende del uso. ${respuestas.map((r) => `${r.uso}, el ${r.p.nombre}`).join(". ")}. Debajo de cada uno explicamos por qué.`,
            },
            {
              q: "¿Es mejor un humidificador ultrasónico o uno evaporativo?",
              a: "El ultrasónico es más silencioso y más barato, pero con agua del grifo dura suelta polvo blanco y conviene usar agua destilada. El evaporativo no suelta polvo blanco y le cuesta mucho pasarse de humedad, a cambio de un filtro que hay que cambiar y algo más de ruido.",
            },
            {
              q: "¿Qué tamaño de humidificador necesito?",
              a: "Depende de los metros cuadrados y de la altura del techo. En nuestro catálogo, los modelos pensados para dormitorio llevan de 3 a 4,5 litros y los de salón, de 6 litros en adelante. Para tu caso exacto, la calculadora te da el caudal y el depósito con los m² de tu habitación.",
            },
            ...(consumo.length
              ? [
                  {
                    q: "¿Un humidificador gasta mucha luz?",
                    a: `No. Los ${consumo.length} modelos analizados con consumo publicado gastan entre ${eur(gastoMin)} y ${eur(gastoMax)} al mes en vapor frío, con 8 horas al día a 0,18 €/kWh. El vapor caliente sí se nota en la factura.`,
                  },
                ]
              : []),
            {
              q: "¿Cada cuánto actualizáis este ranking?",
              a: "Revisamos precios y stock cada 30 días. Si algo cambia de verdad (sube mucho de precio, lo descatalogan o sale otro mejor al mismo precio), reordenamos.",
            },
            {
              q: "¿Hay enlaces de afiliación?",
              a: "Sí. Algunos llevan a Amazon, PcComponentes y alguna tienda más. Si compras desde ahí, nos llevamos una comisión pequeñita y a ti no te cuesta nada extra.",
            },
            {
              q: "¿Por qué no sale la marca X?",
              a: "Si no encontramos ficha técnica oficial accesible y reseñas verificadas suficientes, no lo metemos. Recomendar a ciegas no nos vale.",
            },
          ]}
        />
      </section>

      <section className="mt-16 rounded-3xl bg-gradient-to-br from-primary/90 to-mist-deep p-8 sm:p-10 text-primary-foreground">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold">
          ¿Quieres algo más a medida?
        </h2>
        <p className="mt-2 text-primary-foreground/80">
          Pásate por el selector y cuéntanos tu caso.
        </p>
        <Link
          to="/selector"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-background px-5 py-3 text-sm font-medium text-foreground"
        >
          Abrir el selector <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </article>
  );
}
