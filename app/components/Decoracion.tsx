import Link from "next/link";
import type { Temporada } from "../lib/temporada";

type TemporadaActiva = Exclude<Temporada, null>;

const COLORES: Record<TemporadaActiva, string[]> = {
  navidad: ["#dc2626", "#facc15", "#16a34a", "#2563eb"],
  "anio-nuevo": ["#facc15", "#f8fafc", "#eab308", "#93c5fd"],
};

// Guirnalda de luces: se repite a lo ancho sin importar el tamaño de pantalla.
export function Guirnalda({ temporada, className = "" }: { temporada: TemporadaActiva; className?: string }) {
  const id = `luces-${temporada}`;
  const focos = [
    { x: 20, y: 12 },
    { x: 60, y: 17 },
    { x: 100, y: 17 },
    { x: 140, y: 12 },
  ];

  return (
    <svg aria-hidden="true" className={`pointer-events-none block h-8 w-full ${className}`}>
      <defs>
        <pattern id={id} width="160" height="32" patternUnits="userSpaceOnUse">
          <path d="M0 2 Q80 28 160 2" fill="none" stroke="#14532d" strokeWidth="2" />
          {focos.map(({ x, y }, i) => (
            <g key={x} className="luz-navidad" style={{ animationDelay: `${i * 0.6}s` }}>
              <rect x={x - 2} y={y - 4} width="4" height="4" fill="#14532d" />
              <ellipse cx={x} cy={y + 5} rx="4" ry="6" fill={COLORES[temporada][i]} stroke="#00000033" strokeWidth="0.5" />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="32" fill={`url(#${id})`} />
    </svg>
  );
}

export function GorroNavidad({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 30" className={className}>
      <path d="M5 23 C8 9 18 2 27 5 C33 7 36 13 36 18 L30 15 C31 18 32 20 32 23 Z" fill="#dc2626" />
      <rect x="2" y="21" width="33" height="7" rx="3.5" fill="#fff" stroke="#d4d4d8" strokeWidth="0.8" />
      <circle cx="36" cy="19" r="3.5" fill="#fff" stroke="#d4d4d8" strokeWidth="0.8" />
    </svg>
  );
}

const SALUDOS: Record<TemporadaActiva, { saludo: string; mensaje: string; fondo: string }> = {
  navidad: {
    saludo: "🎄 ¡Feliz Navidad les desea Metal Mad!",
    mensaje: "Ver ofertas de fin de año",
    fondo: "bg-red-700",
  },
  "anio-nuevo": {
    saludo: "🎆 ¡Feliz Año Nuevo 2027!",
    mensaje: "Equipa tus aulas con las ofertas de fin de año",
    fondo: "bg-blue-950",
  },
};

export function BarraSaludo({ temporada }: { temporada: TemporadaActiva }) {
  const { saludo, mensaje, fondo } = SALUDOS[temporada];

  return (
    <div className={`${fondo} px-4 py-2.5 text-center text-sm text-white`}>
      <span className="font-bold">{saludo}</span>{" "}
      <Link href="/ofertas" className="inline-block font-bold text-yellow-300 underline underline-offset-4 hover:text-yellow-200">
        {mensaje}
      </Link>
    </div>
  );
}
