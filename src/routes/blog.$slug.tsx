import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { AffiliateButton } from "@/components/site/AffiliateButton";
import { AffiliateDisclosure } from "@/components/site/AffiliateDisclosure";
import { getBlogPost, blogPostsOrdenados } from "@/data/blog";
import { getProducto } from "@/data/products";
import { CalendarDays } from "lucide-react";

/**
 * Convierte [texto](/ruta) dentro de un parrafo en un enlace real.
 *
 * `contenido` es texto plano y se pintaba tal cual, asi que los articulos NO
 * podian enlazarse entre si: el unico enlazado interno del blog eran los dos
 * relacionados del pie. Esto habilita enlaces editoriales sin cambiar el
 * esquema ni tocar los articulos ya escritos (si no hay corchetes, no pasa nada).
 */
function conEnlaces(texto: string) {
  const partes: ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let ultimo = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(texto)) !== null) {
    if (m.index > ultimo) partes.push(texto.slice(ultimo, m.index));
    partes.push(
      <Link key={`${m.index}-${m[2]}`} to={m[2]} className="underline underline-offset-2">
        {m[1]}
      </Link>,
    );
    ultimo = m.index + m[0].length;
  }
  if (ultimo === 0) return texto;
  if (ultimo < texto.length) partes.push(texto.slice(ultimo));
  return partes;
}

const celdas = (fila: string) =>
  fila
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());

/**
 * Un elemento de `contenido` puede ser, ademas de un parrafo:
 * - un subtitulo, si empieza por "## " (los articulos largos no tenian H2 y
 *   Google no veia la estructura de preguntas que responden);
 * - una tabla, si empieza por "|" (filas separadas por \n, la primera es la
 *   cabecera y la de guiones se ignora), para comparativas con datos.
 * Los articulos antiguos no empiezan por ninguna de las dos cosas, asi que se
 * siguen pintando igual.
 */
function Bloque({ texto }: { texto: string }) {
  if (texto.startsWith("## ")) {
    return (
      <h2 className="pt-4 font-display text-2xl font-semibold tracking-tight text-foreground">
        {texto.slice(3)}
      </h2>
    );
  }
  if (texto.startsWith("|")) {
    const filas = texto
      .split("\n")
      .filter((f) => f.trim() && !/^[\s|:-]+$/.test(f))
      .map(celdas);
    const [cabecera, ...cuerpo] = filas;
    return (
      <div className="not-prose overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-secondary text-left">
            <tr>
              {cabecera.map((c, i) => (
                <th key={i} className="px-4 py-2 font-medium">
                  {conEnlaces(c)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cuerpo.map((fila, i) => (
              <tr key={i} className="border-t border-border align-top">
                {fila.map((c, j) => (
                  <td key={j} className={j === 0 ? "px-4 py-2 font-medium" : "px-4 py-2"}>
                    {conEnlaces(c)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return <p>{conEnlaces(texto)}</p>;
}

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    const title = post ? `${post.metaTitulo ?? post.titulo} — HumiSalud` : "Artículo — HumiSalud";
    const description = post?.metaDescripcion ?? post?.resumen ?? "";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        {
          property: "og:url",
          content: post ? `https://humisalud.com/blog/${post.slug}` : "https://humisalud.com/blog",
        },
      ],
      links: post ? [{ rel: "canonical", href: `https://humisalud.com/blog/${post.slug}` }] : [],
      scripts: post
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Article",
                headline: post.titulo,
                description: post.resumen,
                datePublished: post.fecha,
                dateModified: post.actualizado ?? post.fecha,
                author: { "@type": "Organization", name: "HumiSalud" },
              }),
            },
          ]
        : [],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-5 py-20 text-center">
      <h1 className="font-display text-3xl font-semibold">Artículo no encontrado</h1>
      <Link to="/blog" className="mt-4 inline-block text-primary underline">
        Ver el blog
      </Link>
    </div>
  ),
  component: BlogPostPage,
});

function BlogPostPage() {
  const { post } = Route.useLoaderData();
  // Relacionados: primero los de la MISMA categoria, luego se completa rotando
  // desde la posicion del articulo actual. Antes se cogian siempre los 2 mas
  // recientes, asi que los articulos antiguos no recibian NINGUN enlace interno
  // y Search Console los dejaba en "Descubierta: actualmente sin indexar".
  const resto = blogPostsOrdenados.filter((p) => p.slug !== post.slug);
  const mismaCat = resto.filter((p) => p.categoria === post.categoria);
  const posicion = blogPostsOrdenados.findIndex((p) => p.slug === post.slug);
  const rotados = resto.map((_, i) => resto[(posicion + 1 + i) % resto.length]);
  const otros = [...new Set([...mismaCat, ...rotados])].slice(0, 3);

  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:py-16 prose-editorial">
      <Breadcrumbs
        items={[
          { to: "/", label: "Inicio" },
          { to: "/blog", label: "Blog" },
          { label: post.titulo },
        ]}
      />
      <header className="mt-6 not-prose">
        <p className="text-xs uppercase tracking-[0.18em] text-primary font-medium">
          {post.categoria}
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight">
          {post.titulo}
        </h1>
        <p className="mt-4 text-xs text-muted-foreground inline-flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5" />
          {new Date(post.fecha).toLocaleDateString("es-ES", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
          {post.actualizado && post.actualizado !== post.fecha && (
            <span>
              · Actualizado el{" "}
              {new Date(post.actualizado).toLocaleDateString("es-ES", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          )}
        </p>
      </header>

      {post.imagenPortada && (
        <figure className="mt-8 not-prose">
          <img
            src={post.imagenPortada.src}
            alt={post.imagenPortada.alt}
            loading="eager"
            className="w-full aspect-[16/9] object-cover rounded-2xl"
          />
          {post.imagenPortada.credito && (
            <figcaption className="mt-2 text-xs text-muted-foreground">
              {post.imagenPortada.credito}
            </figcaption>
          )}
        </figure>
      )}

      <div className="mt-8 space-y-5 text-base leading-relaxed text-foreground/90">
        {post.contenido.map((parrafo, i) => {
          const imagen = post.imagenes?.[i];
          return (
            <div key={i}>
              <Bloque texto={parrafo} />
              {imagen && (
                <figure className="mt-5 not-prose">
                  <img
                    src={imagen.src}
                    alt={imagen.alt}
                    loading="lazy"
                    className="w-full rounded-2xl"
                  />
                  {imagen.credito && (
                    <figcaption className="mt-2 text-xs text-muted-foreground">
                      {imagen.credito}
                    </figcaption>
                  )}
                </figure>
              )}
            </div>
          );
        })}
      </div>

      {post.afiliados && post.afiliados.length > 0 && (
        <section className="mt-10 not-prose rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-lg font-semibold">
            {post.afiliados.length > 1
              ? "Los modelos de este artículo"
              : "¿Te interesa este modelo?"}
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {post.afiliados.map((a, i) => {
              // Si el enlace dice a qué ficha corresponde, el botón nombra el
              // modelo: con varios enlaces a Amazon, todos decían lo mismo.
              const prod = a.producto ? getProducto(a.producto) : undefined;
              return (
                <AffiliateButton
                  key={`${a.comercio}-${a.producto ?? i}`}
                  href={a.href}
                  comercio={a.comercio}
                  producto={prod?.slug}
                  nombre={prod?.nombre}
                  marca={prod?.marca}
                  posicion="blog-articulo"
                >
                  {prod ? `Ver ${prod.nombre} en ${a.comercio}` : undefined}
                </AffiliateButton>
              );
            })}
          </div>
          <div className="mt-4">
            <AffiliateDisclosure />
          </div>
        </section>
      )}

      {otros.length > 0 && (
        <section className="mt-14 not-prose">
          <h2 className="font-display text-xl font-semibold tracking-tight">Sigue leyendo</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {otros.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="block rounded-2xl border border-border bg-card p-5 transition-transform hover:scale-[1.01]"
              >
                <p className="text-xs uppercase tracking-wider text-primary font-medium">
                  {p.categoria}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold">{p.titulo}</h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
