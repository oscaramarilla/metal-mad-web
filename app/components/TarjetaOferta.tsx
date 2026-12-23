import Image from "next/image";
import { enlaceWhatsApp, formatearGs, porcentajeDescuento, type Oferta } from "../lib/ofertas";

export default function TarjetaOferta({ oferta }: { oferta: Oferta }) {
  const descuento = porcentajeDescuento(oferta);

  return (
    <article className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 text-left">
      <div className="relative mb-4 aspect-[4/3] w-full">
        <Image
          src={`/ofertas/${oferta.id}.webp`}
          alt={`${oferta.nombre} Metal Mad`}
          fill
          className="object-contain"
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
        />
        {descuento > 0 && (
          <span className="absolute left-0 top-0 rounded-lg bg-red-600 px-2.5 py-1 text-sm font-black text-white">
            -{descuento}%
          </span>
        )}
      </div>

      <h3 className="text-lg font-black leading-snug text-blue-950">{oferta.nombre}</h3>
      <p className="mb-4 text-sm text-zinc-600">
        {oferta.detalle}
        {oferta.codigo && <span className="whitespace-nowrap"> · Cód. {oferta.codigo}</span>}
      </p>

      <div className="mb-4 mt-auto">
        {oferta.precioAnterior && (
          <p className="text-sm text-zinc-500">
            <span className="sr-only">Precio anterior: </span>
            <s>{formatearGs(oferta.precioAnterior)}</s>
          </p>
        )}
        <p className="text-2xl font-black text-zinc-900">
          {oferta.desde && <span className="text-sm font-bold text-zinc-600">Desde </span>}
          {formatearGs(oferta.precio)}
        </p>
      </div>

      <a
        href={enlaceWhatsApp(oferta)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Cotizar ${oferta.nombre} por WhatsApp`}
        className="rounded-xl bg-blue-600 px-5 py-3 text-center font-bold text-white transition-colors hover:bg-blue-700"
      >
        Cotizar por WhatsApp
      </a>
    </article>
  );
}
