"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Printer,
  CheckCircle2,
  Clock,
  XCircle,
  DollarSign,
  PawPrint,
  User,
  IdCard,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Receipt,
  Stethoscope,
} from "lucide-react";
import {
  PageHeader,
  Badge,
  Button,
  ButtonVariants,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components";
import { cn } from "@/lib/utils";

type EstadoFactura = "Pagada" | "Pendiente" | "Anulada";

interface ItemFacturaDetalle {
  id: string;
  codigo: string;
  descripcion: string;
  cantidad: number;
  precioUnitario: number;
  gravaIva: boolean;
}

interface FacturaDetalle {
  id: string;
  numero: string;
  claveAcceso: string;
  fechaEmision: string;
  horaEmision: string;
  estado: EstadoFactura;
  metodoPago: string;
  referenciaPago?: string;
  emitidoPor: string;
  propietario: {
    id: string;
    nombre: string;
    identificacion: string;
    telefono: string;
    email: string;
    direccion: string;
  };
  paciente: {
    id: string;
    codigo: string;
    nombre: string;
    especie: string;
    raza: string;
  };
  items: ItemFacturaDetalle[];
  observaciones?: string;
}

const facturasDetalleMock: FacturaDetalle[] = [
  {
    id: "1",
    numero: "FAC-001-000482",
    claveAcceso: "0612202601179283746500120010010000004821234567814",
    fechaEmision: "06 Dic 2026",
    horaEmision: "09:42",
    estado: "Pagada",
    metodoPago: "Tarjeta de Crédito / Débito",
    referenciaPago: "Lote #042 · Aut. 894120",
    emitidoPor: "Daniela Villacís (Recepción)",
    propietario: {
      id: "1",
      nombre: "Carlos Mendoza",
      identificacion: "1718492031",
      telefono: "099 123 4567",
      email: "carlos.mendoza@email.com",
      direccion: "Av. Interoceánica y Oswaldo Guayasamín, Tumbaco",
    },
    paciente: {
      id: "1",
      codigo: "PAC-001",
      nombre: "Max",
      especie: "Perro",
      raza: "Golden Retriever",
    },
    items: [
      {
        id: "i1",
        codigo: "SRV-001",
        descripcion: "Consulta Médica General y Evaluación Preventiva",
        cantidad: 1,
        precioUnitario: 20.0,
        gravaIva: true,
      },
      {
        id: "i2",
        codigo: "VAC-001",
        descripcion: "Vacuna Séxtuple Canina (DHPPi + L · Lote #VX-892)",
        cantidad: 1,
        precioUnitario: 22.0,
        gravaIva: false,
      },
    ],
    observaciones: "Próximo refuerzo anual programado para diciembre 2027.",
  },
  {
    id: "2",
    numero: "FAC-001-000481",
    claveAcceso: "0612202601179283746500120010010000004811234567819",
    fechaEmision: "06 Dic 2026",
    horaEmision: "10:25",
    estado: "Pendiente",
    metodoPago: "Por definir",
    emitidoPor: "Daniela Villacís (Recepción)",
    propietario: {
      id: "2",
      nombre: "Ana Lucía Torres",
      identificacion: "1722904815",
      telefono: "098 765 4321",
      email: "analucia.torres@email.com",
      direccion: "Sector La Primavera, Calle B, Cumbayá",
    },
    paciente: {
      id: "2",
      codigo: "PAC-002",
      nombre: "Luna",
      especie: "Gato",
      raza: "Siamés",
    },
    items: [
      {
        id: "i3",
        codigo: "SRV-002",
        descripcion: "Control Post-operatorio y Retiro de Puntos",
        cantidad: 1,
        precioUnitario: 15.0,
        gravaIva: true,
      },
      {
        id: "i4",
        codigo: "INS-012",
        descripcion: "Curación Tópica Clorhexidina Spray",
        cantidad: 1,
        precioUnitario: 18.25,
        gravaIva: false,
      },
    ],
    observaciones: "Cliente cancelará mediante transferencia bancaria en la tarde.",
  },
];

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function FacturaDetallePage({ params }: PageProps) {
  const { id } = use(params);

  const facturaInicial =
    facturasDetalleMock.find((f) => f.id === id) ??
    (["3", "4", "5", "6", "7"].includes(id) ? facturasDetalleMock[0] : null);

  if (!facturaInicial) {
    notFound();
  }

  const [estado, setEstado] = useState<EstadoFactura>(facturaInicial.estado);
  const [metodoPago, setMetodoPago] = useState(facturaInicial.metodoPago);

  const registrarCobro = () => {
    setEstado("Pagada");
    setMetodoPago("Efectivo");
  };

  const anularFactura = () => {
    setEstado("Anulada");
  };

  // Cálculos de desglose tributario
  const subtotal15 = facturaInicial.items
    .filter((i) => i.gravaIva)
    .reduce((acc, i) => acc + i.cantidad * i.precioUnitario, 0);

  const subtotal0 = facturaInicial.items
    .filter((i) => !i.gravaIva)
    .reduce((acc, i) => acc + i.cantidad * i.precioUnitario, 0);

  const subtotalGeneral = subtotal15 + subtotal0;
  const iva15 = subtotal15 * 0.15;
  const total = subtotalGeneral + iva15;

  return (
    <div className="space-y-6">
      {/* Cabecera con acciones */}
      <PageHeader
        title={`Comprobante · ${facturaInicial.numero}`}
        description={`Emitido el ${facturaInicial.fechaEmision} a las ${facturaInicial.horaEmision}`}
      >
        <Link
          href="/facturacion"
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <ArrowLeft className="size-4" />
          Volver
        </Link>

        {estado === "Pendiente" && (
          <Button
            type="button"
            variant="outline"
            onClick={registrarCobro}
            className="gap-2 border-emerald-500/40 text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-400"
          >
            <DollarSign className="size-4" />
            Registrar cobro
          </Button>
        )}

        {estado !== "Anulada" && (
          <Button
            type="button"
            variant="ghost"
            onClick={anularFactura}
            className="gap-2 text-red-500 hover:bg-red-500/10 hover:text-red-600"
          >
            <XCircle className="size-4" />
            Anular
          </Button>
        )}

        <Button
          type="button"
          onClick={() => window.print()}
          className="gap-2 bg-teal-600 text-white hover:bg-teal-700"
        >
          <Printer className="size-4" />
          Imprimir factura
        </Button>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Columna izquierda: Documento tributario / Comprobante (8 cols) */}
        <div className="lg:col-span-8">
          <Card className="shadow-xs">
            {/* Encabezado de clínica y datos del comprobante */}
            <CardHeader className="border-b pb-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-teal-600 text-white">
                      <Stethoscope className="size-4" />
                    </div>
                    <CardTitle className="font-heading text-xl font-bold">
                      VetCare Clínica Veterinaria
                    </CardTitle>
                  </div>
                  <p className="font-mono text-xs text-muted-foreground">
                    Ruc: 1792837465001 · Obligado a llevar contabilidad
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Av. Interoceánica Km 14, Tumbaco · Quito, Ecuador
                  </p>
                </div>

                <div className="space-y-1.5 rounded-lg border bg-muted/30 p-3 sm:text-right">
                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <span className="text-xs font-medium text-muted-foreground">
                      Estado:
                    </span>
                    {estado === "Pagada" && (
                      <Badge className="gap-1 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="size-3" />
                        Pagada
                      </Badge>
                    )}
                    {estado === "Pendiente" && (
                      <Badge className="gap-1 bg-amber-500/15 text-amber-700 dark:text-amber-300">
                        <Clock className="size-3" />
                        Pendiente
                      </Badge>
                    )}
                    {estado === "Anulada" && (
                      <Badge className="gap-1 bg-red-500/15 text-red-700 dark:text-red-300">
                        <XCircle className="size-3" />
                        Anulada
                      </Badge>
                    )}
                  </div>

                  <p className="font-mono text-sm font-bold">
                    {facturaInicial.numero}
                  </p>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    Fecha: {facturaInicial.fechaEmision} ·{" "}
                    {facturaInicial.horaEmision}
                  </p>
                </div>
              </div>

              {/* Clave de acceso / Autorización */}
              <div className="mt-4 rounded-md bg-muted/40 px-3 py-2">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Clave de acceso / Autorización electrónica
                </p>
                <p className="mt-0.5 break-all font-mono text-[11px] text-foreground/80">
                  {facturaInicial.claveAcceso}
                </p>
              </div>
            </CardHeader>

            <CardContent className="space-y-6 pt-6">
              {/* Bloque receptor (Propietario y Paciente) */}
              <div className="grid gap-4 rounded-lg border p-4 text-xs sm:grid-cols-2">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Facturado a
                  </p>
                  <Link
                    href={`/propietarios/${facturaInicial.propietario.id}`}
                    className="flex items-center gap-1.5 font-heading text-sm font-bold hover:text-teal-600 hover:underline dark:hover:text-teal-400"
                  >
                    <User className="size-3.5 text-teal-600 dark:text-teal-400" />
                    {facturaInicial.propietario.nombre}
                  </Link>
                  <p className="flex items-center gap-1.5 font-mono text-muted-foreground">
                    <IdCard className="size-3.5" />
                    CI/Ruc: {facturaInicial.propietario.identificacion}
                  </p>
                  <p className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="size-3.5 shrink-0" />
                    <span>{facturaInicial.propietario.direccion}</span>
                  </p>
                </div>

                <div className="space-y-1.5 border-t pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Paciente y Contacto
                  </p>
                  <Link
                    href={`/pacientes/${facturaInicial.paciente.id}`}
                    className="flex items-center gap-1.5 font-heading text-sm font-bold hover:text-teal-600 hover:underline dark:hover:text-teal-400"
                  >
                    <PawPrint className="size-3.5 text-teal-600 dark:text-teal-400" />
                    {facturaInicial.paciente.nombre} (
                    {facturaInicial.paciente.codigo})
                  </Link>
                  <p className="text-muted-foreground">
                    {facturaInicial.paciente.especie} ·{" "}
                    {facturaInicial.paciente.raza}
                  </p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 pt-0.5 text-muted-foreground">
                    <span className="flex items-center gap-1 font-mono">
                      <Phone className="size-3" />
                      {facturaInicial.propietario.telefono}
                    </span>
                    <span className="flex items-center gap-1">
                      <Mail className="size-3" />
                      {facturaInicial.propietario.email}
                    </span>
                  </div>
                </div>
              </div>

              {/* Tabla de ítems facturados */}
              <div className="overflow-x-auto rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/40">
                      <TableHead className="w-[95px]">Código</TableHead>
                      <TableHead>Descripción</TableHead>
                      <TableHead className="text-center">Cant.</TableHead>
                      <TableHead className="text-right">P. Unit.</TableHead>
                      <TableHead className="text-center">IVA</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {facturaInicial.items.map((item) => {
                      const totalLinea = item.cantidad * item.precioUnitario;

                      return (
                        <TableRow key={item.id}>
                          <TableCell className="font-mono text-xs text-muted-foreground">
                            {item.codigo}
                          </TableCell>
                          <TableCell className="text-xs font-medium">
                            {item.descripcion}
                          </TableCell>
                          <TableCell className="text-center font-mono text-xs">
                            {item.cantidad}
                          </TableCell>
                          <TableCell className="text-right font-mono text-xs">
                            ${item.precioUnitario.toFixed(2)}
                          </TableCell>
                          <TableCell className="text-center font-mono text-xs text-muted-foreground">
                            {item.gravaIva ? "15%" : "0%"}
                          </TableCell>
                          <TableCell className="text-right font-mono text-xs font-semibold">
                            ${totalLinea.toFixed(2)}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              {/* Pie de factura: Observaciones + Totales */}
              <div className="grid gap-6 pt-2 sm:grid-cols-12">
                <div className="space-y-2 text-xs sm:col-span-7">
                  {facturaInicial.observaciones && (
                    <div className="rounded-lg bg-muted/40 p-3">
                      <p className="font-semibold text-foreground">
                        Observaciones:
                      </p>
                      <p className="mt-1 text-muted-foreground">
                        {facturaInicial.observaciones}
                      </p>
                    </div>
                  )}
                  <p className="text-[11px] text-muted-foreground">
                    Emitido por:{" "}
                    <span className="font-medium text-foreground">
                      {facturaInicial.emitidoPor}
                    </span>
                  </p>
                </div>

                <div className="space-y-2 rounded-lg border bg-muted/20 p-4 font-mono text-xs sm:col-span-5">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal 15%:</span>
                    <span>${subtotal15.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal 0%:</span>
                    <span>${subtotal0.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-b pb-2 text-muted-foreground">
                    <span>IVA (15%):</span>
                    <span>${iva15.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-heading text-sm font-bold text-foreground">
                      TOTAL:
                    </span>
                    <span className="text-lg font-bold text-teal-700 dark:text-teal-400">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Columna derecha: Información de pago y enlaces rápidos (4 cols) */}
        <div className="space-y-6 lg:col-span-4">
          <Card className="shadow-xs">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <CreditCard className="size-4 text-teal-600 dark:text-teal-400" />
                Información de Cobro
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-3 text-xs">
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Forma de pago:</span>
                <span className="font-semibold">{metodoPago}</span>
              </div>

              {facturaInicial.referenciaPago && (
                <div className="flex justify-between border-b pb-2">
                  <span className="text-muted-foreground">Referencia:</span>
                  <span className="font-mono">
                    {facturaInicial.referenciaPago}
                  </span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-muted-foreground">Monto total:</span>
                <span className="font-mono font-bold">
                  ${total.toFixed(2)}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-xs">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <Receipt className="size-4 text-teal-600 dark:text-teal-400" />
                Accesos Rápidos
              </CardTitle>
            </CardHeader>

            <CardContent className="flex flex-col gap-2">
              <Link
                href={`/propietarios/${facturaInicial.propietario.id}`}
                className={cn(
                  ButtonVariants({ variant: "outline", size: "sm" }),
                  "w-full justify-start gap-2 text-xs"
                )}
              >
                <User className="size-3.5 text-teal-600" />
                Ver ficha del propietario
              </Link>

              <Link
                href={`/pacientes/${facturaInicial.paciente.id}`}
                className={cn(
                  ButtonVariants({ variant: "outline", size: "sm" }),
                  "w-full justify-start gap-2 text-xs"
                )}
              >
                <PawPrint className="size-3.5 text-teal-600" />
                Ver expediente de {facturaInicial.paciente.nombre}
              </Link>

              <Link
                href="/facturacion/nueva"
                className={cn(
                  ButtonVariants({ variant: "outline", size: "sm" }),
                  "w-full justify-start gap-2 text-xs"
                )}
              >
                <Receipt className="size-3.5 text-teal-600" />
                Emitir otro comprobante
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}