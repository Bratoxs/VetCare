"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Package,
  DollarSign,
  Layers,
  CalendarClock,
  Barcode,
  ThermometerSnowflake,
  Percent,
  Activity,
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
  Label,
  Textarea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components";

import { cn } from "@/lib/utils";

type CategoriaProducto = "Medicamentos" | "Vacunas" | "Alimentos" | "Insumos";

const productosInventarioMock = [
  {
    id: "1",
    sku: "VAC-001",
    nombre: "Vacuna Séxtuple Canina (DHPPi + L)",
    categoria: "Vacunas" as CategoriaProducto,
    presentacion: "Frasco monodosis 1 ml",
    laboratorio: "Zoetis",
    lote: "VX-892",
    fechaVencimiento: "2027-08-15",
    stockActual: "24",
    stockMinimo: "10",
    precioCosto: "11.50",
    precioVenta: "22.00",
    aplicaIva: "false",
    requiereRefrigeracion: "true",
    estado: "Activo",
    observaciones:
      "Conservar estrictamente entre 2°C y 8°C. No congelar. Agitar antes de aplicar.",
  },
  {
    id: "2",
    sku: "MED-014",
    nombre: "Amoxicilina + Ácido Clavulánico 250mg",
    categoria: "Medicamentos" as CategoriaProducto,
    presentacion: "Caja x 10 tabletas",
    laboratorio: "Boehringer Ingelheim",
    lote: "AMX-410",
    fechaVencimiento: "2027-03-20",
    stockActual: "4",
    stockMinimo: "8",
    precioCosto: "7.80",
    precioVenta: "14.50",
    aplicaIva: "false",
    requiereRefrigeracion: "false",
    estado: "Activo",
    observaciones:
      "Antibiótico de amplio espectro uso veterinario. Mantener en lugar fresco y seco.",
  },
  {
    id: "3",
    sku: "MED-022",
    nombre: "Apoquel 5.4 mg (Oclacitinib)",
    categoria: "Medicamentos" as CategoriaProducto,
    presentacion: "Blíster x 20 comprimidos",
    laboratorio: "Zoetis",
    lote: "APQ-904",
    fechaVencimiento: "2027-11-10",
    stockActual: "12",
    stockMinimo: "5",
    precioCosto: "24.00",
    precioVenta: "38.00",
    aplicaIva: "false",
    requiereRefrigeracion: "false",
    estado: "Activo",
    observaciones: "Uso bajo prescripción médica dermatológica.",
  },
];

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function EditarProductoInventarioPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();

  const productoExistente =
    productosInventarioMock.find((p) => p.id === id) ??
    (["4", "5", "6"].includes(id) ? productosInventarioMock[0] : null);

  if (!productoExistente) {
    notFound();
  }

  const [guardando, setGuardando] = useState(false);
  const [formData, setFormData] = useState({
    sku: productoExistente.sku,
    nombre: productoExistente.nombre,
    categoria: productoExistente.categoria,
    presentacion: productoExistente.presentacion,
    laboratorio: productoExistente.laboratorio,
    lote: productoExistente.lote,
    fechaVencimiento: productoExistente.fechaVencimiento,
    stockActual: productoExistente.stockActual,
    stockMinimo: productoExistente.stockMinimo,
    precioCosto: productoExistente.precioCosto,
    precioVenta: productoExistente.precioVenta,
    aplicaIva: productoExistente.aplicaIva,
    requiereRefrigeracion: productoExistente.requiereRefrigeracion,
    estado: productoExistente.estado,
    observaciones: productoExistente.observaciones,
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Cálculo automático de margen de ganancia en tiempo real
  const costo = parseFloat(formData.precioCosto) || 0;
  const venta = parseFloat(formData.precioVenta) || 0;
  const ganancia = venta - costo;
  const margenPorcentaje =
    costo > 0 && venta > 0 ? ((ganancia / costo) * 100).toFixed(1) : "0.0";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGuardando(true);

    setTimeout(() => {
      console.log("Producto actualizado:", { id, ...formData });
      setGuardando(false);
      router.push("/inventario");
    }, 500);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Editar Producto · ${productoExistente.sku}`}
        description={`Actualiza precios, lote, stock mínimo o conservación de ${productoExistente.nombre}.`}
      >
        <Link
          href="/inventario"
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <ArrowLeft className="size-4" />
          Volver a inventario
        </Link>
      </PageHeader>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Columna izquierda: Datos del producto, precios y conservación (8 cols) */}
          <div className="space-y-6 lg:col-span-8">
            {/* Tarjeta 1: Identificación del Producto */}
            <Card className="shadow-xs">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-heading text-base">
                  <Package className="size-4 text-teal-600 dark:text-teal-400" />
                  Identificación del Producto
                </CardTitle>
                <CardDescription>
                  Información comercial, categoría y presentación farmacéutica.
                </CardDescription>
              </CardHeader>

              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="sku" className="flex items-center gap-1.5">
                    <Barcode className="size-3.5 text-muted-foreground" />
                    Código SKU / Referencia <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="sku"
                    value={formData.sku}
                    onChange={(e) =>
                      handleChange("sku", e.target.value.toUpperCase())
                    }
                    className="font-mono text-xs"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="categoria">
                    Categoría <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.categoria}
                    onValueChange={(val) =>
                      handleChange(
                        "categoria",
                        (val as CategoriaProducto) ?? "Medicamentos"
                      )
                    }
                  >
                    <SelectTrigger id="categoria">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Medicamentos">Medicamentos</SelectItem>
                      <SelectItem value="Vacunas">Vacunas</SelectItem>
                      <SelectItem value="Alimentos">Alimentos</SelectItem>
                      <SelectItem value="Insumos">Insumos Clínicos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="nombre">
                    Nombre del producto / Principio activo{" "}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="nombre"
                    value={formData.nombre}
                    onChange={(e) => handleChange("nombre", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="presentacion">
                    Presentación / Contenido <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="presentacion"
                    value={formData.presentacion}
                    onChange={(e) =>
                      handleChange("presentacion", e.target.value)
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="laboratorio">Laboratorio / Marca</Label>
                  <Input
                    id="laboratorio"
                    value={formData.laboratorio}
                    onChange={(e) =>
                      handleChange("laboratorio", e.target.value)
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Tarjeta 2: Precios y Rentabilidad */}
            <Card className="shadow-xs">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-heading text-base">
                  <DollarSign className="size-4 text-teal-600 dark:text-teal-400" />
                  Precios e Impuestos
                </CardTitle>
                <CardDescription>
                  Ajusta el costo de adquisición y el precio de venta al público (PVP).
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="precioCosto">Costo unitario ($)</Label>
                    <Input
                      id="precioCosto"
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.precioCosto}
                      onChange={(e) =>
                        handleChange("precioCosto", e.target.value)
                      }
                      className="font-mono"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="precioVenta">
                      Precio PVP ($) <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="precioVenta"
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.precioVenta}
                      onChange={(e) =>
                        handleChange("precioVenta", e.target.value)
                      }
                      className="font-mono"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="aplicaIva">Tratamiento IVA</Label>
                    <Select
                      value={formData.aplicaIva}
                      onValueChange={(val) =>
                        handleChange("aplicaIva", val ?? "true")
                      }
                    >
                      <SelectTrigger id="aplicaIva">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="true">Grava IVA (15%)</SelectItem>
                        <SelectItem value="false">Tarifa 0% / Exento</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {costo > 0 && venta > 0 && (
                  <div className="flex items-center justify-between rounded-lg border bg-muted/40 px-3.5 py-2.5 text-xs">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Percent className="size-3.5 text-teal-600 dark:text-teal-400" />
                      Margen bruto estimado por unidad:
                    </span>
                    <span
                      className={cn(
                        "font-mono font-bold",
                        ganancia >= 0
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-red-600 dark:text-red-400"
                      )}
                    >
                      ${ganancia.toFixed(2)} ({margenPorcentaje}%)
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Tarjeta 3: Conservación y Notas */}
            <Card className="shadow-xs">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-heading text-base">
                  <ThermometerSnowflake className="size-4 text-teal-600 dark:text-teal-400" />
                  Conservación y Observaciones
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-2 sm:max-w-xs">
                  <Label htmlFor="requiereRefrigeracion">
                    ¿Requiere cadena de frío (2°C - 8°C)?
                  </Label>
                  <Select
                    value={formData.requiereRefrigeracion}
                    onValueChange={(val) =>
                      handleChange("requiereRefrigeracion", val ?? "false")
                    }
                  >
                    <SelectTrigger id="requiereRefrigeracion">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="false">
                        No (Temperatura ambiente)
                      </SelectItem>
                      <SelectItem value="true">
                        Sí (Refrigeración obligatoria)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="observaciones">
                    Indicaciones de almacenamiento o proveedor
                  </Label>
                  <Textarea
                    id="observaciones"
                    rows={2}
                    value={formData.observaciones}
                    onChange={(e) =>
                      handleChange("observaciones", e.target.value)
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Columna derecha: Estado, Stock, Lote y Guardado (4 cols) */}
          <div className="space-y-6 lg:col-span-4">
            <Card className="shadow-xs">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-heading text-base">
                  <Activity className="size-4 text-teal-600 dark:text-teal-400" />
                  Estado en Catálogo
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-2">
                <Label htmlFor="estado">Disponibilidad del producto</Label>
                <Select
                  value={formData.estado}
                  onValueChange={(val) =>
                    handleChange("estado", val ?? "Activo")
                  }
                >
                  <SelectTrigger id="estado">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Activo">Activo (en uso / venta)</SelectItem>
                    <SelectItem value="Descontinuado">
                      Descontinuado / Inactivo
                    </SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            <Card className="shadow-xs">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-heading text-base">
                  <Layers className="size-4 text-teal-600 dark:text-teal-400" />
                  Existencias y Lote
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="stockActual">
                      Stock actual <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="stockActual"
                      type="number"
                      min="0"
                      value={formData.stockActual}
                      onChange={(e) =>
                        handleChange("stockActual", e.target.value)
                      }
                      className="font-mono"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stockMinimo">
                      Stock mínimo <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="stockMinimo"
                      type="number"
                      min="0"
                      value={formData.stockMinimo}
                      onChange={(e) =>
                        handleChange("stockMinimo", e.target.value)
                      }
                      className="font-mono"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lote">Número de lote</Label>
                  <Input
                    id="lote"
                    value={formData.lote}
                    onChange={(e) =>
                      handleChange("lote", e.target.value.toUpperCase())
                    }
                    className="font-mono text-xs"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="fechaVencimiento"
                    className="flex items-center gap-1.5"
                  >
                    <CalendarClock className="size-3.5 text-muted-foreground" />
                    Fecha de caducidad
                  </Label>
                  <Input
                    id="fechaVencimiento"
                    type="date"
                    value={formData.fechaVencimiento}
                    onChange={(e) =>
                      handleChange("fechaVencimiento", e.target.value)
                    }
                    className="font-mono text-xs"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Tarjeta de confirmación */}
            <Card className="border-teal-500/20 bg-teal-500/[0.03] shadow-xs">
              <CardContent className="space-y-3 pt-6">
                <p className="text-xs text-muted-foreground">
                  Si el stock actual queda igual o por debajo de{" "}
                  <span className="font-mono font-semibold text-foreground">
                    {formData.stockMinimo || 0} unidades
                  </span>
                  , se mantendrá la alerta de reposición en bodega.
                </p>

                <div className="flex flex-col gap-2 pt-2">
                  <Button
                    type="submit"
                    disabled={guardando}
                    className="w-full gap-2 bg-teal-600 text-white hover:bg-teal-700"
                  >
                    <Save className="size-4" />
                    {guardando ? "Guardando cambios..." : "Guardar cambios"}
                  </Button>

                  <Link
                    href="/inventario"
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
    </div>
  );
}