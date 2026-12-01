import { createFileRoute } from "@tanstack/react-router";
import { CalculatorWidget } from "@/components/site/CalculatorWidget";

export const Route = createFileRoute("/calculadora")({
  head: () => ({
    meta: [
      // 01/12/2026: posición 7,9 con 374 impresiones y búsquedas ocultas. El
      // título dice ya qué hace la página en las palabras de quien busca.
      { title: "Calculadora: qué humidificador necesitas según los m²" },
      {
        name: "description",
        content:
          "Mete los m² de tu habitación y la altura del techo y te decimos qué humidificador necesitas: caudal, depósito y modelos que llegan. Gratis y sin registro.",
      },
      {
        property: "og:title",
        content: "Calculadora: qué humidificador necesitas según los m² | HumiSalud",
      },
      { property: "og:url", content: "https://humisalud.com/calculadora" },
    ],
    links: [
      { rel: "canonical", href: "https://humisalud.com/calculadora" },
      { rel: "alternate", hrefLang: "es", href: "/calculadora" },
      { rel: "alternate", hrefLang: "en", href: "/en/calculator" },
      { rel: "alternate", hrefLang: "x-default", href: "/calculadora" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <header className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.18em] text-primary font-medium">Calculadora</p>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
          Qué humidificador necesitas según los m² de tu habitación
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          Te dice cuántos gramos de agua por hora (g/h) y qué tamaño de depósito necesitas para
          llegar a la humedad que quieres en tu habitación. La fórmula parte de la humedad absoluta
          a 20 °C y la ajustamos por las renovaciones de aire por hora (ACH).
        </p>
      </header>
      <div className="mt-10">
        <CalculatorWidget />
      </div>
    </section>
  );
}
