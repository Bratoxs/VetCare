"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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

export default function NuevoProductoInventarioPage() {
  const router = useRouter();
  const [guardando, setGuardando] = useState(false);

  const [formData, setFormData] = useState({
    sku: "",
    nombre: "",
    categoria: "Medicamentos" as CategoriaProducto,
    presentacion: "",
    laboratorio: "",
    lote: "",
    fechaVencimiento: "",
    stockInicial: "10",
    stockMinimo: "5",
    precioCosto: "",
    precioVenta: "",
    aplicaIva: "true",
    requiereRefrigeracion: "false",
    observaciones: "",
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
      console.log("Producto registrado en inventario:", formData);
      setGuardando(false);
      router.push("/inventario");
    }, 500);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Registrar Nuevo Producto"
        description="Añade fármacos, vacunas, alimentos o insumos clínicos al catálogo de bodega."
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
          {/* Columna izquierda: Datos del producto, lote y precios (8 cols) */}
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
                    placeholder="Ej. MED-025, VAC-008..."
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
                    placeholder="Ej. Meloxicam 1.5 mg/ml Suspensión Oral..."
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
                    placeholder="Ej. Frasco 30 ml, Caja x 10 tabletas, Saco 2 kg..."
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
                    placeholder="Ej. Zoetis, Boehringer, Royal Canin..."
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
                  Define el costo de adquisición y el precio de venta al público (PVP).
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
                      placeholder="0.00"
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
                      placeholder="0.00"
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

                {/* Indicador automático de margen */}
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

            {/* Tarjeta 3: Almacenamiento y Notas */}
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
                    placeholder="Ej. Mantener protegido de la luz, distribuidor autorizado..."
                    value={formData.observaciones}
                    onChange={(e) =>
                      handleChange("observaciones", e.target.value)
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Columna derecha: Stock, Lote y Guardado (4 cols) */}
          <div className="space-y-6 lg:col-span-4">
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
                    <Label htmlFor="stockInicial">
                      Stock inicial <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="stockInicial"
                      type="number"
                      min="0"
                      value={formData.stockInicial}
                      onChange={(e) =>
                        handleChange("stockInicial", e.target.value)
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
                    placeholder="Ej. LT-2026-88"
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
                  Cuando las existencias sean iguales o inferiores a{" "}
                  <span className="font-mono font-semibold text-foreground">
                    {formData.stockMinimo || 0} unidades
                  </span>
                  , el sistema activará una alerta automática en el Dashboard.
                </p>

                <div className="flex flex-col gap-2 pt-2">
                  <Button
                    type="submit"
                    disabled={guardando}
                    className="w-full gap-2 bg-teal-600 text-white hover:bg-teal-700"
                  >
                    <Save className="size-4" />
                    {guardando ? "Guardando producto..." : "Guardar producto"}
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