"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Save,
  User,
  PawPrint,
  Plus,
  Trash2,
  Receipt,
  CreditCard,
  IdCard,
  ShoppingCart,
  Sparkles,
} from "lucide-react";
import {
  PageHeader,
  Input,
  Button,
  ButtonVariants,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Label,
  Textarea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components";

import { cn } from "@/lib/utils";

interface DetalleFacturaItem {
  id: string;
  codigo: string;
  descripcion: string;
  cantidad: number;
  precioUnitario: number;
  gravaIva: boolean;
}

const propietariosDisponibles = [
  {
    id: "1",
    nombre: "Carlos Mendoza",
    identificacion: "1718492031",
    email: "carlos.mendoza@email.com",
    mascotas: [
      { id: "1", nombre: "Max" },
      { id: "6", nombre: "Bruno" },
    ],
  },
  {
    id: "2",
    nombre: "Ana Lucía Torres",
    identificacion: "1722904815",
    email: "analucia.torres@email.com",
    mascotas: [{ id: "2", nombre: "Luna" }],
  },
  {
    id: "3",
    nombre: "Javier Paredes",
    identificacion: "0918374650",
    email: "jparedes@email.com",
    mascotas: [{ id: "3", nombre: "Rocky" }],
  },
  {
    id: "4",
    nombre: "Sofía Zambrano",
    identificacion: "1715092834",
    email: "sofia.zambrano@email.com",
    mascotas: [
      { id: "4", nombre: "Mía" },
      { id: "7", nombre: "Simba" },
    ],
  },
];

// Servicios y productos frecuentes para agregar con 1 clic
const catalogoRapido = [
  {
    codigo: "SRV-001",
    descripcion: "Consulta Médica General",
    precioUnitario: 20.0,
    gravaIva: true,
  },
  {
    codigo: "SRV-002",
    descripcion: "Control / Seguimiento Clínico",
    precioUnitario: 12.0,
    gravaIva: true,
  },
  {
    codigo: "VAC-001",
    descripcion: "Vacuna Séxtuple Canina",
    precioUnitario: 22.0,
    gravaIva: false,
  },
  {
    codigo: "VAC-004",
    descripcion: "Vacuna Triple Felina",
    precioUnitario: 20.0,
    gravaIva: false,
  },
  {
    codigo: "MED-014",
    descripcion: "Amoxicilina + Ácido Clavulánico 250mg (Caja)",
    precioUnitario: 14.5,
    gravaIva: false,
  },
  {
    codigo: "MED-022",
    descripcion: "Apoquel 5.4mg (Blíster x 20)",
    precioUnitario: 38.0,
    gravaIva: false,
  },
];

function NuevaFacturaForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const propietarioQuery = searchParams.get("propietario") ?? "";
  const pacienteQuery = searchParams.get("paciente") ?? "";

  // Si viene pacienteQuery pero no propietarioQuery, buscamos a su dueño
  const propietarioPorPaciente = pacienteQuery
    ? propietariosDisponibles.find((prop) =>
        prop.mascotas.some((m) => m.id === pacienteQuery)
      )
    : undefined;

  const propietarioInicialId =
    propietarioQuery || propietarioPorPaciente?.id || "1";

  const propietarioInicial = propietariosDisponibles.find(
    (p) => p.id === propietarioInicialId
  );

  const [guardando, setGuardando] = useState(false);
  const [propietarioId, setPropietarioId] = useState(propietarioInicialId);
  const [pacienteId, setPacienteId] = useState(
    pacienteQuery || propietarioInicial?.mascotas[0]?.id || ""
  );
  const [fechaEmision, setFechaEmision] = useState("2026-12-07");
  const [metodoPago, setMetodoPago] = useState("Efectivo");
  const [estadoPago, setEstadoPago] = useState("Pagada");
  const [observaciones, setObservaciones] = useState("");

  const [items, setItems] = useState<DetalleFacturaItem[]>([
    {
      id: "1",
      codigo: "SRV-001",
      descripcion: "Consulta Médica General",
      cantidad: 1,
      precioUnitario: 20.0,
      gravaIva: true,
    },
  ]);

  const propietarioActual = propietariosDisponibles.find(
    (p) => p.id === propietarioId
  );

  const handlePropietarioChange = (nuevoPropId: string) => {
    setPropietarioId(nuevoPropId);
    const prop = propietariosDisponibles.find((p) => p.id === nuevoPropId);
    setPacienteId(prop?.mascotas[0]?.id ?? "");
  };

  const agregarDesdeCatalogo = (itemCatalogo: (typeof catalogoRapido)[0]) => {
    setItems((prev) => {
      const existente = prev.find((i) => i.codigo === itemCatalogo.codigo);
      if (existente) {
        return prev.map((i) =>
          i.codigo === itemCatalogo.codigo
            ? { ...i, cantidad: i.cantidad + 1 }
            : i
        );
      }
      return [
        ...prev,
        {
          id: crypto.randomUUID(),
          codigo: itemCatalogo.codigo,
          descripcion: itemCatalogo.descripcion,
          cantidad: 1,
          precioUnitario: itemCatalogo.precioUnitario,
          gravaIva: itemCatalogo.gravaIva,
        },
      ];
    });
  };

  const agregarLineaVacia = () => {
    setItems((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        codigo: "ITEM",
        descripcion: "",
        cantidad: 1,
        precioUnitario: 0,
        gravaIva: true,
      },
    ]);
  };

  const actualizarItem = (
    id: string,
    field: keyof DetalleFacturaItem,
    value: string | number | boolean
  ) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const eliminarItem = (id: string) => {
    if (items.length === 1) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Cálculos tributarios (Subtotal 15%, Subtotal 0%, IVA 15%, Total)
  const subtotalConIva = items
    .filter((i) => i.gravaIva)
    .reduce((acc, i) => acc + i.cantidad * i.precioUnitario, 0);

  const subtotalCero = items
    .filter((i) => !i.gravaIva)
    .reduce((acc, i) => acc + i.cantidad * i.precioUnitario, 0);

  const subtotalGeneral = subtotalConIva + subtotalCero;
  const valorIva = subtotalConIva * 0.15;
  const totalFactura = subtotalGeneral + valorIva;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGuardando(true);

    const payload = {
      propietarioId,
      pacienteId,
      fechaEmision,
      metodoPago: estadoPago === "Pendiente" ? "Por definir" : metodoPago,
      estadoPago,
      items,
      subtotalGeneral,
      valorIva,
      totalFactura,
      observaciones,
    };

    setTimeout(() => {
      console.log("Factura emitida:", payload);
      setGuardando(false);
      router.push("/facturacion");
    }, 500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Columna izquierda: Cliente + Catálogo rápido + Tabla de ítems (8 cols) */}
        <div className="space-y-6 lg:col-span-8">
          {/* Tarjeta 1: Datos del Cliente y Paciente */}
          <Card className="shadow-xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <User className="size-4 text-teal-600 dark:text-teal-400" />
                Datos del Cliente y Paciente
              </CardTitle>
              <CardDescription>
                Selecciona el titular de la factura y la mascota atendida.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="propietario">
                    Propietario / Razón social{" "}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={propietarioId}
                    onValueChange={(val) => handlePropietarioChange(val ?? "")}
                  >
                    <SelectTrigger id="propietario">
                      <SelectValue placeholder="Selecciona un cliente..." />
                    </SelectTrigger>
                    <SelectContent>
                      {propietariosDisponibles.map((prop) => (
                        <SelectItem key={prop.id} value={prop.id}>
                          {prop.nombre} ({prop.identificacion})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="paciente" className="flex items-center gap-1.5">
                    <PawPrint className="size-3.5 text-teal-600 dark:text-teal-400" />
                    Paciente asociado
                  </Label>
                  <Select
                    value={pacienteId}
                    onValueChange={(val) => setPacienteId(val ?? "")}
                  >
                    <SelectTrigger id="paciente">
                      <SelectValue placeholder="Selecciona mascota..." />
                    </SelectTrigger>
                    <SelectContent>
                      {propietarioActual?.mascotas.map((m) => (
                        <SelectItem key={m.id} value={m.id}>
                          {m.nombre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {propietarioActual && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-muted/40 px-3.5 py-2 text-xs">
                  <span className="flex items-center gap-1.5 font-mono text-muted-foreground">
                    <IdCard className="size-3.5" />
                    CI/Ruc: {propietarioActual.identificacion}
                  </span>
                  <span className="text-muted-foreground">
                    Envío comprobante:{" "}
                    <span className="font-medium text-foreground">
                      {propietarioActual.email}
                    </span>
                  </span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tarjeta 2: Detalle de Servicios y Productos */}
          <Card className="shadow-xs">
            <CardHeader className="pb-3">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <CardTitle className="flex items-center gap-2 font-heading text-base">
                    <ShoppingCart className="size-4 text-teal-600 dark:text-teal-400" />
                    Detalle de Servicios y Productos
                  </CardTitle>
                  <CardDescription>
                    Agrega rubros desde el catálogo rápido o añade líneas manuales.
                  </CardDescription>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={agregarLineaVacia}
                  className="gap-1.5 text-xs"
                >
                  <Plus className="size-3.5" />
                  Línea manual
                </Button>
              </div>

              {/* Atajos rápidos de servicios/medicamentos */}
              <div className="pt-3">
                <p className="mb-2 flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                  <Sparkles className="size-3 text-teal-600" />
                  Agregar rápido:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {catalogoRapido.map((item) => (
                    <Button
                      key={item.codigo}
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => agregarDesdeCatalogo(item)}
                      className="h-7 gap-1.5 text-xs font-normal hover:bg-teal-500/15 hover:text-teal-700 dark:hover:text-teal-300"
                    >
                      <Plus className="size-3" />
                      <span>{item.descripcion}</span>
                      <span className="font-mono font-semibold">
                        ${item.precioUnitario.toFixed(2)}
                      </span>
                    </Button>
                  ))}
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="overflow-x-auto rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/40">
                      <TableHead className="min-w-[200px]">
                        Descripción
                      </TableHead>
                      <TableHead className="w-[85px]">Cant.</TableHead>
                      <TableHead className="w-[110px]">P. Unit ($)</TableHead>
                      <TableHead className="w-[95px]">IVA</TableHead>
                      <TableHead className="w-[100px] text-right">
                        Subtotal
                      </TableHead>
                      <TableHead className="w-[45px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((item) => {
                      const subtotalLinea = item.cantidad * item.precioUnitario;

                      return (
                        <TableRow key={item.id}>
                          <TableCell>
                            <Input
                              placeholder="Servicio o medicamento..."
                              value={item.descripcion}
                              onChange={(e) =>
                                actualizarItem(
                                  item.id,
                                  "descripcion",
                                  e.target.value
                                )
                              }
                              className="h-8 text-xs"
                              required
                            />
                          </TableCell>

                          <TableCell>
                            <Input
                              type="number"
                              min="1"
                              value={item.cantidad}
                              onChange={(e) =>
                                actualizarItem(
                                  item.id,
                                  "cantidad",
                                  Math.max(1, parseInt(e.target.value) || 1)
                                )
                              }
                              className="h-8 font-mono text-xs"
                            />
                          </TableCell>

                          <TableCell>
                            <Input
                              type="number"
                              step="0.01"
                              min="0"
                              value={item.precioUnitario}
                              onChange={(e) =>
                                actualizarItem(
                                  item.id,
                                  "precioUnitario",
                                  parseFloat(e.target.value) || 0
                                )
                              }
                              className="h-8 font-mono text-xs"
                            />
                          </TableCell>

                          <TableCell>
                            <Select
                              value={item.gravaIva ? "15" : "0"}
                              onValueChange={(val) =>
                                actualizarItem(
                                  item.id,
                                  "gravaIva",
                                  val === "15"
                                )
                              }
                            >
                              <SelectTrigger className="h-8 font-mono text-xs">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="15">15%</SelectItem>
                                <SelectItem value="0">0%</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>

                          <TableCell className="text-right font-mono text-xs font-semibold">
                            ${subtotalLinea.toFixed(2)}
                          </TableCell>

                          <TableCell className="text-right">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              disabled={items.length === 1}
                              onClick={() => eliminarItem(item.id)}
                              className="size-7 text-red-500 hover:bg-red-500/10 hover:text-red-600"
                            >
                              <Trash2 className="size-3.5" />
                              <span className="sr-only">Eliminar línea</span>
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              <div className="space-y-2">
                <Label htmlFor="observaciones">
                  Observaciones del comprobante
                </Label>
                <Textarea
                  id="observaciones"
                  rows={2}
                  placeholder="Notas adicionales para la factura o referencia de transferencia..."
                  value={observaciones}
                  onChange={(e) => setObservaciones(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Columna derecha: Condiciones de pago y Totales (4 cols) */}
        <div className="space-y-6 lg:col-span-4">
          <Card className="shadow-xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <CreditCard className="size-4 text-teal-600 dark:text-teal-400" />
                Condiciones de Pago
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fechaEmision">Fecha de emisión</Label>
                <Input
                  id="fechaEmision"
                  type="date"
                  value={fechaEmision}
                  onChange={(e) => setFechaEmision(e.target.value)}
                  className="font-mono text-xs"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="estadoPago">Estado del cobro</Label>
                <Select
                  value={estadoPago}
                  onValueChange={(val) => setEstadoPago(val ?? "Pagada")}
                >
                  <SelectTrigger id="estadoPago">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pagada">Pagada (Cobro inmediato)</SelectItem>
                    <SelectItem value="Pendiente">
                      Pendiente (Cuenta por cobrar)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {estadoPago === "Pagada" && (
                <div className="space-y-2">
                  <Label htmlFor="metodoPago">Forma de pago</Label>
                  <Select
                    value={metodoPago}
                    onValueChange={(val) => setMetodoPago(val ?? "Efectivo")}
                  >
                    <SelectTrigger id="metodoPago">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Efectivo">Efectivo</SelectItem>
                      <SelectItem value="Tarjeta">
                        Tarjeta de Crédito / Débito
                      </SelectItem>
                      <SelectItem value="Transferencia">
                        Transferencia Bancaria
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Resumen numérico y botón emitir */}
          <Card className="border-teal-500/20 bg-teal-500/[0.03] shadow-xs">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <Receipt className="size-4 text-teal-600 dark:text-teal-400" />
                Resumen a Cobrar
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-3 text-xs">
              <div className="space-y-1.5 border-b pb-3 font-mono">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal 15%:</span>
                  <span>${subtotalConIva.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal 0%:</span>
                  <span>${subtotalCero.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>IVA (15%):</span>
                  <span>${valorIva.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="font-heading text-sm font-bold">
                  Total a pagar:
                </span>
                <span className="font-mono text-2xl font-bold text-teal-700 dark:text-teal-400">
                  ${totalFactura.toFixed(2)}
                </span>
              </div>

              <div className="flex flex-col gap-2 pt-3">
                <Button
                  type="submit"
                  disabled={guardando}
                  className="w-full gap-2 bg-teal-600 text-white hover:bg-teal-700"
                >
                  <Save className="size-4" />
                  {guardando ? "Emitiendo factura..." : "Emitir comprobante"}
                </Button>

                <Link
                  href="/facturacion"
                  className={cn(
                    ButtonVariants({ variant: "outline" }),
                    "w-full justify-center"
                  )}
                >
                  Cancelar
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}

export default function NuevaFacturaPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Nueva Factura"
        description="Genera un comprobante de venta por consultas médicas, vacunas o productos."
      >
        <Link
          href="/facturacion"
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <ArrowLeft className="size-4" />
          Volver a facturación
        </Link>
      </PageHeader>

      <Suspense
        fallback={
          <div className="text-sm text-muted-foreground">
            Cargando punto de facturación...
          </div>
        }
      >
        <NuevaFacturaForm />
      </Suspense>
    </div>
  );
}