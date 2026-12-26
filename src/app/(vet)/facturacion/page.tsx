"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Receipt,
  DollarSign,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Printer,
  CreditCard,
  Banknote,
  ArrowRightLeft,
  User,
  PawPrint,
} from "lucide-react";
import {
  PageHeader,
  Input,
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
type MetodoPago = "Efectivo" | "Tarjeta" | "Transferencia" | "Por definir";

interface Factura {
  id: string;
  numero: string;
  fecha: string;
  propietario: string;
  identificacion: string;
  paciente: string;
  conceptoPrincipal: string;
  itemsCount: number;
  subtotal: number;
  iva: number;
  total: number;
  metodoPago: MetodoPago;
  estado: EstadoFactura;
}

const facturasMock: Factura[] = [
  {
    id: "1",
    numero: "FAC-001-000482",
    fecha: "06 Dic 2026",
    propietario: "Carlos Mendoza",
    identificacion: "1718492031",
    paciente: "Max",
    conceptoPrincipal: "Consulta + Vacuna Séxtuple Canina",
    itemsCount: 2,
    subtotal: 40.0,
    iva: 6.0,
    total: 46.0,
    metodoPago: "Tarjeta",
    estado: "Pagada",
  },
  {
    id: "2",
    numero: "FAC-001-000481",
    fecha: "06 Dic 2026",
    propietario: "Ana Lucía Torres",
    identificacion: "1722904815",
    paciente: "Luna",
    conceptoPrincipal: "Control post-operatorio + Medicación",
    itemsCount: 3,
    subtotal: 30.87,
    iva: 4.63,
    total: 35.5,
    metodoPago: "Por definir",
    estado: "Pendiente",
  },
  {
    id: "3",
    numero: "FAC-001-000480",
    fecha: "05 Dic 2026",
    propietario: "Javier Paredes",
    identificacion: "0918374650",
    paciente: "Rocky",
    conceptoPrincipal: "Consulta dermatológica + Apoquel 5.4mg",
    itemsCount: 2,
    subtotal: 68.0,
    iva: 10.2,
    total: 78.2,
    metodoPago: "Transferencia",
    estado: "Pagada",
  },
  {
    id: "4",
    numero: "FAC-001-000479",
    fecha: "04 Dic 2026",
    propietario: "Sofía Zambrano",
    identificacion: "1715092834",
    paciente: "Mía",
    conceptoPrincipal: "Profilaxis dental + Exodoncia + Analgésicos",
    itemsCount: 4,
    subtotal: 120.0,
    iva: 18.0,
    total: 138.0,
    metodoPago: "Tarjeta",
    estado: "Pagada",
  },
  {
    id: "5",
    numero: "FAC-001-000478",
    fecha: "03 Dic 2026",
    propietario: "Valeria Cedeño",
    identificacion: "1309485712",
    paciente: "Copito",
    conceptoPrincipal: "Chequeo dental y corte de uñas",
    itemsCount: 1,
    subtotal: 13.04,
    iva: 1.96,
    total: 15.0,
    metodoPago: "Por definir",
    estado: "Pendiente",
  },
  {
    id: "6",
    numero: "FAC-001-000477",
    fecha: "02 Dic 2026",
    propietario: "Carlos Mendoza",
    identificacion: "1718492031",
    paciente: "Bruno",
    conceptoPrincipal: "Error en digitación de rubro",
    itemsCount: 1,
    subtotal: 25.0,
    iva: 3.75,
    total: 28.75,
    metodoPago: "Efectivo",
    estado: "Anulada",
  },
];

const filtrosEstado: ("Todas" | EstadoFactura)[] = [
  "Todas",
  "Pagada",
  "Pendiente",
  "Anulada",
];

function getEstadoBadge(estado: EstadoFactura) {
  switch (estado) {
    case "Pagada":
      return (
        <Badge className="gap-1 bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300">
          <CheckCircle2 className="size-3" />
          Pagada
        </Badge>
      );
    case "Pendiente":
      return (
        <Badge className="gap-1 bg-amber-500/15 text-amber-700 hover:bg-amber-500/20 dark:text-amber-300">
          <Clock className="size-3" />
          Pendiente
        </Badge>
      );
    default:
      return (
        <Badge className="gap-1 bg-red-500/15 text-red-700 hover:bg-red-500/20 dark:text-red-300">
          <XCircle className="size-3" />
          Anulada
        </Badge>
      );
  }
}

function getMetodoIcon(metodo: MetodoPago) {
  switch (metodo) {
    case "Tarjeta":
      return <CreditCard className="size-3.5 text-teal-600 dark:text-teal-400" />;
    case "Transferencia":
      return <ArrowRightLeft className="size-3.5 text-blue-600 dark:text-blue-400" />;
    case "Efectivo":
      return <Banknote className="size-3.5 text-emerald-600 dark:text-emerald-400" />;
    default:
      return <Clock className="size-3.5 text-muted-foreground" />;
  }
}

export default function FacturacionPage() {
  const [facturas, setFacturas] = useState<Factura[]>(facturasMock);
  const [busqueda, setBusqueda] = useState("");
  const [estadoFiltro, setEstadoFiltro] =
    useState<(typeof filtrosEstado)[number]>("Todas");

  // Permite marcar una factura pendiente como cobrada en el maquetado
  const registrarCobro = (id: string) => {
    setFacturas((prev) =>
      prev.map((f) =>
        f.id === id
          ? { ...f, estado: "Pagada", metodoPago: "Efectivo" }
          : f
      )
    );
  };

  const facturasFiltradas = facturas.filter((fac) => {
    const coincideEstado =
      estadoFiltro === "Todas" || fac.estado === estadoFiltro;

    const texto = busqueda.toLowerCase();
    const coincideTexto =
      fac.numero.toLowerCase().includes(texto) ||
      fac.propietario.toLowerCase().includes(texto) ||
      fac.identificacion.includes(texto) ||
      fac.paciente.toLowerCase().includes(texto) ||
      fac.conceptoPrincipal.toLowerCase().includes(texto);

    return coincideEstado && coincideTexto;
  });

  // KPIs financieros calculados dinámicamente
  const totalCobrado = facturas
    .filter((f) => f.estado === "Pagada")
    .reduce((acc, f) => acc + f.total, 0);

  const totalPorCobrar = facturas
    .filter((f) => f.estado === "Pendiente")
    .reduce((acc, f) => acc + f.total, 0);

  const facturasValidas = facturas.filter((f) => f.estado !== "Anulada");
  const ticketPromedio =
    facturasValidas.length > 0
      ? facturasValidas.reduce((acc, f) => acc + f.total, 0) /
        facturasValidas.length
      : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Facturación"
        description="Emisión de comprobantes, control de caja, cobros pendientes y reportes de venta."
      >
        <Link
          href="/facturacion/nueva"
          className={cn(
            ButtonVariants({ variant: "default" }),
            "gap-2 bg-teal-600 text-white hover:bg-teal-700"
          )}
        >
          <Plus className="size-4" />
          Nueva factura
        </Link>
      </PageHeader>

      {/* Tarjetas de KPIs financieros */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Cobrado
            </CardTitle>
            <div className="rounded-lg bg-emerald-500/10 p-2">
              <DollarSign className="size-4 text-emerald-600 dark:text-emerald-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              ${totalCobrado.toFixed(2)}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Ingresos confirmados en caja
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Cuentas por Cobrar
            </CardTitle>
            <div className="rounded-lg bg-amber-500/10 p-2">
              <Clock className="size-4 text-amber-600 dark:text-amber-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="font-mono text-2xl font-bold text-amber-600 dark:text-amber-400">
              ${totalPorCobrar.toFixed(2)}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {facturas.filter((f) => f.estado === "Pendiente").length} facturas
              pendientes
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Comprobantes Emitidos
            </CardTitle>
            <div className="rounded-lg bg-teal-500/10 p-2">
              <Receipt className="size-4 text-teal-600 dark:text-teal-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="font-mono text-2xl font-bold">
              {facturasValidas.length}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Excluye documentos anulados
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Ticket Promedio
            </CardTitle>
            <div className="rounded-lg bg-blue-500/10 p-2">
              <CreditCard className="size-4 text-blue-600 dark:text-blue-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="font-mono text-2xl font-bold">
              ${ticketPromedio.toFixed(2)}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Promedio por atención facturada
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabla de comprobantes */}
      <Card className="shadow-xs">
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar por N° factura, cliente, Ruc o mascota..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="pl-9"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {filtrosEstado.map((estado) => (
                <Button
                  key={estado}
                  type="button"
                  size="sm"
                  variant={estadoFiltro === estado ? "default" : "outline"}
                  onClick={() => setEstadoFiltro(estado)}
                  className={cn(
                    "h-8 text-xs",
                    estadoFiltro === estado &&
                      "bg-teal-600 text-white hover:bg-teal-700"
                  )}
                >
                  {estado}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {facturasFiltradas.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12 text-center">
              <Receipt className="mb-2 size-8 text-muted-foreground/60" />
              <p className="font-heading font-semibold">
                No se encontraron facturas
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Prueba buscando por otro número de comprobante, cliente o filtro.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow className="border-b border-teal-500/20 bg-teal-500/[0.07] hover:bg-teal-500/[0.07] dark:bg-teal-500/[0.12] dark:hover:bg-teal-500/[0.12]">
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                      N° Comprobante
                    </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                      Cliente / Paciente
                    </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200 hidden lg:table-cell">
                      Detalle
                    </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200 hidden md:table-cell">
                      Método
                    </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                      Total
                    </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                      Estado
                    </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200 text-right">
                      Acciones
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {facturasFiltradas.map((fac) => (
                    <TableRow
                      key={fac.id}
                      className={cn(fac.estado === "Anulada" && "opacity-60")}
                    >
                      {/* Número de factura y fecha */}
                      <TableCell>
                        <div className="font-mono text-xs">
                          <Link
                            href={`/facturacion/${fac.id}`}
                            className="font-semibold hover:text-teal-600 hover:underline dark:hover:text-teal-400"
                          >
                            {fac.numero}
                          </Link>
                          <p className="mt-0.5 text-[11px] text-muted-foreground">
                            {fac.fecha}
                          </p>
                        </div>
                      </TableCell>

                      {/* Cliente y mascota */}
                      <TableCell>
                        <div className="text-xs">
                          <p className="flex items-center gap-1.5 font-semibold">
                            <User className="size-3 text-muted-foreground" />
                            {fac.propietario}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1.5 text-muted-foreground">
                            <PawPrint className="size-3 text-teal-600 dark:text-teal-400" />
                            <span>{fac.paciente}</span>
                            <span className="font-mono">
                              · {fac.identificacion}
                            </span>
                          </p>
                        </div>
                      </TableCell>

                      {/* Concepto e ítems */}
                      <TableCell className="hidden lg:table-cell">
                        <div className="text-xs">
                          <p className="font-medium text-foreground/90">
                            {fac.conceptoPrincipal}
                          </p>
                          <p className="mt-0.5 text-muted-foreground">
                            {fac.itemsCount}{" "}
                            {fac.itemsCount === 1 ? "ítem" : "ítems"} · IVA: $
                            {fac.iva.toFixed(2)}
                          </p>
                        </div>
                      </TableCell>

                      {/* Método de pago */}
                      <TableCell className="hidden md:table-cell">
                        <div className="flex items-center gap-1.5 text-xs">
                          {getMetodoIcon(fac.metodoPago)}
                          <span>{fac.metodoPago}</span>
                        </div>
                      </TableCell>

                      {/* Total en JetBrains Mono */}
                      <TableCell className="font-mono text-xs font-bold">
                        ${fac.total.toFixed(2)}
                      </TableCell>

                      {/* Estado */}
                      <TableCell>{getEstadoBadge(fac.estado)}</TableCell>

                      {/* Acciones */}
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          {fac.estado === "Pendiente" && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => registrarCobro(fac.id)}
                              className="h-8 gap-1 text-xs text-emerald-600 hover:bg-emerald-500/10 hover:text-emerald-700 dark:text-emerald-400"
                            >
                              <DollarSign className="size-3.5" />
                              Cobrar
                            </Button>
                          )}

                          <Link
                            href={`/facturacion/${fac.id}`}
                            title="Ver detalle de factura"
                            className={cn(
                              ButtonVariants({ variant: "ghost", size: "icon" }),
                              "size-8"
                            )}
                          >
                            <Eye className="size-4" />
                            <span className="sr-only">Ver factura</span>
                          </Link>

                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            title="Imprimir comprobante"
                            onClick={() => window.print()}
                            className="size-8"
                          >
                            <Printer className="size-4" />
                            <span className="sr-only">Imprimir</span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}