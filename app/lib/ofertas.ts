// Productos y precios del Catálogo Metal Mad 2027 (public/catalogo.pdf), en guaraníes.
export type Oferta = {
  id: string;
  nombre: string;
  detalle: string;
  codigo?: string;
  precio: number;
  precioAnterior?: number;
  desde?: boolean;
  destacada?: boolean;
};

export type Division = { titulo: string; ofertas: Oferta[] };

export const divisiones: Division[] = [
  {
    titulo: "Estudiantes",
    ofertas: [
      { id: "kit-inicial", nombre: "Kit Nivel Inicial", detalle: "Mesa y silla para guardería", codigo: "EI001", precio: 610000, precioAnterior: 740000, destacada: true },
      { id: "kit-primer-ciclo", nombre: "Kit Primer Ciclo", detalle: "Mesa y silla", codigo: "PC001", precio: 683000, precioAnterior: 800000 },
      { id: "kit-segundo-ciclo", nombre: "Kit Segundo Ciclo", detalle: "Mesa y silla", codigo: "SC 001", precio: 690000, precioAnterior: 850000, destacada: true },
      { id: "kit-tercer-ciclo", nombre: "Kit Tercer Ciclo, EM y Universidad", detalle: "Mesa y silla", codigo: "TC 001", precio: 720000, precioAnterior: 900000, destacada: true },
      { id: "conjunto-trapezoidal", nombre: "Conjunto Trapezoidal", detalle: "Versiones infantil y juvenil", precio: 1500000, desde: true },
    ],
  },
  {
    titulo: "Docentes y aula",
    ofertas: [
      { id: "mesa-silla-profesor", nombre: "Mesa y Silla para Profesor", detalle: "Conjunto completo", precio: 900000, precioAnterior: 1200000, destacada: true },
      { id: "mesa-profesor", nombre: "Mesa para Profesor", detalle: "Mesa individual", precio: 710000, precioAnterior: 980000 },
      { id: "silla-adulto", nombre: "Silla para Adulto", detalle: "Asiento y respaldo plásticos", precio: 196000, precioAnterior: 250000 },
      { id: "estante-profesor", nombre: "Estante para Profesor", detalle: "Cinco espacios de guardado", precio: 1200000, precioAnterior: 1500000 },
      { id: "pizarra", nombre: "Pizarra para Profesor", detalle: "Con soporte móvil y ruedas", precio: 1500000, precioAnterior: 1800000 },
    ],
  },
  {
    titulo: "Universidad y salas de espera",
    ofertas: [
      { id: "tandem", nombre: "Tándem de 3 Asientos", detalle: "Kit tándem Oriplast", codigo: "SC 001", precio: 900000, precioAnterior: 1300000, destacada: true },
      { id: "pupitre-universitario", nombre: "Silla Pupitre Universitaria", detalle: "Kit silla pupitre Smart", codigo: "SP001", precio: 320000, precioAnterior: 380000, destacada: true },
      { id: "silla-sb", nombre: "Silla Modelo SB", detalle: "Asiento y respaldo plásticos", codigo: "SB 001", precio: 280000, precioAnterior: 330000 },
      { id: "silla-iso", nombre: "Silla Modelo Iso", detalle: "Oriplast Metal Mad", codigo: "SOM 001", precio: 220000, precioAnterior: 270000 },
    ],
  },
];

export function precioDe(id: string) {
  const oferta = divisiones.flatMap((division) => division.ofertas).find((o) => o.id === id);
  if (!oferta) throw new Error(`No existe la oferta "${id}"`);
  return oferta.precio;
}

export const ofertasDestacadas = divisiones
  .flatMap((division) => division.ofertas)
  .filter((oferta) => oferta.destacada);

export const CONDICIONES = "Precios unitarios del Catálogo 2027. Costos sin IVA, retirando de la fábrica.";

export const formatearGs = (monto: number) =>
  `Gs. ${String(monto).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;

// Se redondea hacia abajo para no anunciar más descuento que el real.
export const porcentajeDescuento = ({ precio, precioAnterior }: Oferta) =>
  precioAnterior ? Math.floor(((precioAnterior - precio) * 100) / precioAnterior) : 0;

export function enlaceWhatsApp(oferta: Oferta) {
  const codigo = oferta.codigo ? ` (cód. ${oferta.codigo})` : "";
  const mensaje = `Hola Metal Mad, quiero cotizar la oferta: ${oferta.nombre}${codigo}. Cantidad aproximada: `;
  return `https://wa.me/595982451828?text=${encodeURIComponent(mensaje)}`;
}
