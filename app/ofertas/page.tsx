import type { Metadata } from "next";
import Link from "next/link";
import TarjetaOferta from "../components/TarjetaOferta";
import { CONDICIONES, divisiones } from "../lib/ofertas";
import { obtenerTemporada } from "../lib/temporada";

export const metadata: Metadata = {
  title: "Ofertas en Mobiliario Escolar 2027 | Metal Mad Paraguay",
  description: "Ofertas de fábrica en kits de mesa y silla, pupitres universitarios, mesas para profesor, pizarras y tándems. Precios del Catálogo 2027 de Metal Mad en Paraguay.",
  alternates: { canonical: "https://metalmadeas.com/ofertas" },
};

export default function OfertasPage() {
  const temporada = obtenerTemporada();

  return (
    <div className="min-h-screen bg-zinc-50 pb-24 font-sans">
      <header className="bg-blue-950 pb-14 text-white">
        <div className="mx-auto max-w-7xl px-6 pt-12">
          <h1 className="mb-4 text-4xl font-black leading-tight md:text-5xl">
            {temporada ? "Ofertas de fin de año en mobiliario escolar" : "Ofertas en mobiliario escolar 2027"}
          </h1>
          <p className="max-w-2xl text-lg text-blue-100">
            Equipa aulas, salas de profesores y salas de espera para el año lectivo 2027 con precios directos de fábrica.
          </p>
          <p className="mt-4 text-sm text-blue-200">{CONDICIONES}</p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6">
        {divisiones.map((division) => (
          <section key={division.titulo} className="pt-14">
            <h2 className="mb-6 text-2xl font-black text-blue-950 md:text-3xl">{division.titulo}</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {division.ofertas.map((oferta) => (
                <TarjetaOferta key={oferta.id} oferta={oferta} />
              ))}
            </div>
          </section>
        ))}

        <section className="mt-16 flex flex-col gap-6 rounded-2xl bg-white p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="mb-2 text-2xl font-black text-blue-950">¿Necesitas equipar varias aulas?</h2>
            <p className="text-zinc-600">Consulta los precios por volumen o revisa todas las opciones en el catálogo.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={`https://wa.me/595982451828?text=${encodeURIComponent("Hola Metal Mad, vi las ofertas en la web y quiero una cotización por volumen para mi institución.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-yellow-400 px-6 py-4 text-center font-black text-blue-950 transition-colors hover:bg-yellow-500"
            >
              Cotizar por volumen
            </a>
            <Link href="/catalogo" className="rounded-xl bg-zinc-100 px-6 py-4 text-center font-bold text-zinc-800 transition-colors hover:bg-zinc-200">
              Ver Catálogo 2027
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
