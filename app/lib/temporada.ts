export type Temporada = "navidad" | "anio-nuevo" | null;

// Fechas de la campaña 2026/2027, inclusive, en hora de Paraguay (AAAA-MM-DD).
const INICIO_NAVIDAD = "2026-12-01";
const FIN_NAVIDAD = "2026-12-25";
const FIN_ANIO_NUEVO = "2027-01-06";

// Las páginas se regeneran cada hora (ver `revalidate` en layout.tsx), así que
// el saludo cambia y la decoración se retira sola, sin volver a desplegar.
export function obtenerTemporada(fecha: Date = new Date()): Temporada {
  const hoy = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Asuncion",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(fecha);

  if (hoy < INICIO_NAVIDAD || hoy > FIN_ANIO_NUEVO) return null;
  return hoy <= FIN_NAVIDAD ? "navidad" : "anio-nuevo";
}
