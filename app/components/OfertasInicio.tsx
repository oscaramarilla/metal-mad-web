import Link from "next/link";
import { CONDICIONES, ofertasDestacadas } from "../lib/ofertas";
import { obtenerTemporada } from "../lib/temporada";
import { Guirnalda } from "./Decoracion";
import TarjetaOferta from "./TarjetaOferta";

export default function OfertasInicio() {
  const temporada = obtenerTemporada();

  return (
    <section className="bg-blue-950 pb-16">
      {temporada && <Guirnalda temporada={temporada} />}
      <div className="mx-auto max-w-7xl px-6 pt-12">
        <h2 className="mb-3 text-3xl font-black text-white md:text-4xl">
          {temporada ? "Ofertas de fin de año" : "Ofertas del Catálogo 2027"}
        </h2>
        <p className="mb-10 max-w-2xl text-lg text-blue-100">
          Deja tus aulas listas para el año lectivo 2027 con precios de fábrica.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ofertasDestacadas.map((oferta) => (
            <TarjetaOferta key={oferta.id} oferta={oferta} />
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-blue-200">{CONDICIONES}</p>
          <Link
            href="/ofertas"
            className="shrink-0 rounded-xl bg-yellow-400 px-8 py-4 text-center font-black text-blue-950 transition-colors hover:bg-yellow-300"
          >
            Ver todas las ofertas
          </Link>
        </div>
      </div>
    </section>
  );
}
