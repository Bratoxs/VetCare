"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Minus,
  Package,
  AlertTriangle,
  Syringe,
  Pill,
  Bone,
  Bandage,
  CalendarClock,
  Pencil,
  DollarSign,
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

type CategoriaProducto = "Medicamentos" | "Vacunas" | "Alimentos" | "Insumos";

interface ProductoInventario {
  id: string;
  sku: string;
  nombre: string;
  categoria: CategoriaProducto;
  presentacion: string;
  lote: string;
  vencimiento: string;
  proximoVencer?: boolean;
  stock: number;
  stockMinimo: number;
  precioVenta: number;
}

const inventarioMock: ProductoInventario[] = [
  {
    id: "1",
    sku: "VAC-001",
    nombre: "Vacuna Séxtuple Canina",
    categoria: "Vacunas",
    presentacion: "Frasco monodosis 1ml",
    lote: "VX-892",
    vencimiento: "15 Mar 2027",
    stock: 3,
    stockMinimo: 10,
    precioVenta: 22.0,
  },
  {
    id: "2",
    sku: "MED-014",
    nombre: "Amoxicilina + Ácido Clavulánico 250mg",
    categoria: "Medicamentos",
    presentacion: "Caja x 10 tabletas",
    lote: "AMX-402",
    vencimiento: "20 Ene 2027",
    proximoVencer: true,
    stock: 5,
    stockMinimo: 8,
    precioVenta: 14.5,
  },
  {
    id: "3",
    sku: "MED-022",
    nombre: "Apoquel 5.4mg (Oclacitinib)",
    categoria: "Medicamentos",
    presentacion: "Blíster x 20 comprimidos",
    lote: "APQ-119",
    vencimiento: "10 Nov 2027",
    stock: 18,
    stockMinimo: 6,
    precioVenta: 38.0,
  },
  {
    id: "4",
    sku: "ALI-005",
    nombre: "Royal Canin Gastrointestinal Canino",
    categoria: "Alimentos",
    presentacion: "Saco 2 kg",
    lote: "RC-991",
    vencimiento: "30 Ago 2027",
    stock: 12,
    stockMinimo: 5,
    precioVenta: 32.0,
  },
  {
    id: "5",
    sku: "INS-009",
    nombre: "Jeringas Descartables 3ml con Aguja",
    categoria: "Insumos",
    presentacion: "Caja x 100 unidades",
    lote: "JR-550",
    vencimiento: "01 Dic 2028",
    stock: 2,
    stockMinimo: 5,
    precioVenta: 12.0,
  },
  {
    id: "6",
    sku: "VAC-004",
    nombre: "Vacuna Triple Felina",
    categoria: "Vacunas",
    presentacion: "Frasco monodosis 1ml",
    lote: "TF-310",
    vencimiento: "05 Feb 2027",
    proximoVencer: true,
    stock: 14,
    stockMinimo: 8,
    precioVenta: 20.0,
  },
];

const filtrosCategoria: ("Todos" | CategoriaProducto | "Stock bajo")[] = [
  "Todos",
  "Stock bajo",
  "Medicamentos",
  "Vacunas",
  "Alimentos",
  "Insumos",
];

function getCategoriaBadge(categoria: CategoriaProducto) {
  switch (categoria) {
    case "Vacunas":
      return (
        <Badge className="gap-1 bg-blue-500/15 text-blue-700 hover:bg-blue-500/20 dark:text-blue-300">
          <Syringe className="size-3" />
          Vacunas
        </Badge>
      );
    case "Medicamentos":
      return (
        <Badge className="gap-1 bg-teal-500/15 text-teal-700 hover:bg-teal-500/20 dark:text-teal-300">
          <Pill className="size-3" />
          Medicamentos
        </Badge>
      );
    case "Alimentos":
      return (
        <Badge className="gap-1 bg-amber-500/15 text-amber-700 hover:bg-amber-500/20 dark:text-amber-300">
          <Bone className="size-3" />
          Alimentos
        </Badge>
      );
    default:
      return (
        <Badge className="gap-1 bg-purple-500/15 text-purple-700 hover:bg-purple-500/20 dark:text-purple-300">
          <Bandage className="size-3" />
          Insumos
        </Badge>
      );
  }
}

export default function InventarioPage() {
  const [productos, setProductos] =
    useState<ProductoInventario[]>(inventarioMock);
  const [busqueda, setBusqueda] = useState("");
  const [filtroActivo, setFiltroActivo] =
    useState<(typeof filtrosCategoria)[number]>("Todos");

  // Ajuste rápido de stock (+1 / -1)
  const ajustarStock = (id: string, delta: number) => {
    setProductos((prev) =>
      prev.map((prod) =>
        prod.id === id
          ? { ...prod, stock: Math.max(0, prod.stock + delta) }
          : prod
      )
    );
  };

  const productosFiltrados = productos.filter((prod) => {
    const coincideFiltro =
      filtroActivo === "Todos"
        ? true
        : filtroActivo === "Stock bajo"
        ? prod.stock <= prod.stockMinimo
        : prod.categoria === filtroActivo;

    const texto = busqueda.toLowerCase();
    const coincideTexto =
      prod.nombre.toLowerCase().includes(texto) ||
      prod.sku.toLowerCase().includes(texto) ||
      prod.lote.toLowerCase().includes(texto) ||
      prod.presentacion.toLowerCase().includes(texto);

    return coincideFiltro && coincideTexto;
  });

  // KPIs calculados dinámicamente
  const totalItems = productos.length;
  const itemsStockBajo = productos.filter(
    (p) => p.stock <= p.stockMinimo
  ).length;
  const itemsProximosVencer = productos.filter((p) => p.proximoVencer).length;
  const valorInventario = productos.reduce(
    (acc, p) => acc + p.stock * p.precioVenta,
    0
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Inventario"
        description="Control de fármacos, vacunas, insumos clínicos y alertas de reposición."
      >
        <Link
          href="/inventario/nuevo"
          className={cn(
            ButtonVariants({ variant: "default" }),
            "gap-2 bg-teal-600 text-white hover:bg-teal-700"
          )}
        >
          <Plus className="size-4" />
          Nuevo producto
        </Link>
      </PageHeader>

      {/* Tarjetas de resumen de inventario */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Productos Registrados
            </CardTitle>
            <div className="rounded-lg bg-teal-500/10 p-2">
              <Package className="size-4 text-teal-600 dark:text-teal-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="font-mono text-2xl font-bold">{totalItems}</div>
            <p className="mt-1 text-xs text-muted-foreground">
              SKUs activos en catálogo
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Alerta Stock Bajo
            </CardTitle>
            <div className="rounded-lg bg-red-500/10 p-2">
              <AlertTriangle className="size-4 text-red-600 dark:text-red-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="font-mono text-2xl font-bold text-red-600 dark:text-red-400">
              {itemsStockBajo}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Por debajo del mínimo establecido
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Próximos a Vencer
            </CardTitle>
            <div className="rounded-lg bg-amber-500/10 p-2">
              <CalendarClock className="size-4 text-amber-600 dark:text-amber-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="font-mono text-2xl font-bold text-amber-600 dark:text-amber-400">
              {itemsProximosVencer}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Lotes con caducidad cercana
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Valor en Bodega
            </CardTitle>
            <div className="rounded-lg bg-emerald-500/10 p-2">
              <DollarSign className="size-4 text-emerald-600 dark:text-emerald-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="font-mono text-2xl font-bold">
              ${valorInventario.toFixed(2)}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Calculado a precio PVP
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabla de productos */}
      <Card className="shadow-xs">
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="relative w-full xl:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar por producto, SKU o lote..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="pl-9"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {filtrosCategoria.map((filtro) => (
                <Button
                  key={filtro}
                  type="button"
                  size="sm"
                  variant={filtroActivo === filtro ? "default" : "outline"}
                  onClick={() => setFiltroActivo(filtro)}
                  className={cn(
                    "h-8 text-xs",
                    filtroActivo === filtro &&
                      "bg-teal-600 text-white hover:bg-teal-700"
                  )}
                >
                  {filtro}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {productosFiltrados.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12 text-center">
              <Package className="mb-2 size-8 text-muted-foreground/60" />
              <p className="font-heading font-semibold">
                No se encontraron productos
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Prueba buscando por otro nombre, SKU o cambia el filtro seleccionado.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow className="border-b border-teal-500/20 bg-teal-500/[0.07] hover:bg-teal-500/[0.07] dark:bg-teal-500/[0.12] dark:hover:bg-teal-500/[0.12]">
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                      SKU
                    </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                      Producto
                    </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                      Categoría
                    </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200 hidden lg:table-cell">
                      Lote / Vencimiento
                    </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200">Stock</TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200 hidden sm:table-cell">
                      Precio PVP
                    </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200 text-right">
                      Acciones
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {productosFiltrados.map((prod) => {
                    const esStockBajo = prod.stock <= prod.stockMinimo;

                    return (
                      <TableRow key={prod.id}>
                        {/* SKU */}
                        <TableCell className="font-mono text-xs font-medium text-muted-foreground">
                          {prod.sku}
                        </TableCell>

                        {/* Nombre y presentación */}
                        <TableCell>
                          <div>
                            <Link
                              href={`/inventario/${prod.id}`}
                              className="font-semibold hover:text-teal-600 hover:underline dark:hover:text-teal-400"
                            >
                              {prod.nombre}
                            </Link>
                            <p className="text-xs text-muted-foreground">
                              {prod.presentacion}
                            </p>
                          </div>
                        </TableCell>

                        {/* Categoría */}
                        <TableCell>{getCategoriaBadge(prod.categoria)}</TableCell>

                        {/* Lote y fecha de caducidad */}
                        <TableCell className="hidden lg:table-cell">
                          <div className="font-mono text-xs">
                            <p className="text-muted-foreground">
                              Lote: {prod.lote}
                            </p>
                            <p
                              className={cn(
                                "mt-0.5",
                                prod.proximoVencer
                                  ? "font-semibold text-amber-600 dark:text-amber-400"
                                  : "text-muted-foreground"
                              )}
                            >
                              Vence: {prod.vencimiento}
                            </p>
                          </div>
                        </TableCell>

                        {/* Control rápido de stock */}
                        <TableCell>
                          <div className="flex items-center gap-1.5">
                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              onClick={() => ajustarStock(prod.id, -1)}
                              aria-label="Restar stock"
                              className="size-7"
                            >
                              <Minus className="size-3" />
                            </Button>

                            <span
                              className={cn(
                                "min-w-9 text-center font-mono text-xs font-bold",
                                esStockBajo
                                  ? "rounded bg-red-500/15 px-1.5 py-0.5 text-red-700 dark:text-red-300"
                                  : "text-foreground"
                              )}
                            >
                              {prod.stock}
                            </span>

                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              onClick={() => ajustarStock(prod.id, 1)}
                              aria-label="Sumar stock"
                              className="size-7"
                            >
                              <Plus className="size-3" />
                            </Button>
                          </div>
                          {esStockBajo && (
                            <p className="mt-1 text-[11px] font-medium text-red-600 dark:text-red-400">
                              Mínimo: {prod.stockMinimo}
                            </p>
                          )}
                        </TableCell>

                        {/* Precio unitario */}
                        <TableCell className="hidden font-mono text-xs font-semibold sm:table-cell">
                          ${prod.precioVenta.toFixed(2)}
                        </TableCell>

                        {/* Editar */}
                        <TableCell className="text-right">
                          <Link
                            href={`/inventario/${prod.id}/editar`}
                            title="Editar producto"
                            className={cn(
                              ButtonVariants({ variant: "ghost", size: "icon" }),
                              "size-8"
                            )}
                          >
                            <Pencil className="size-4" />
                            <span className="sr-only">Editar producto</span>
                          </Link>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}