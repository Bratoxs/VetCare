"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Users,
  Phone,
  Mail,
  PawPrint,
  Eye,
  Pencil,
  IdCard,
  MapPin,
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components";

import { cn } from "@/lib/utils";

interface MascotaResumen {
  id: string;
  nombre: string;
  especie: "Perro" | "Gato" | "Otro";
}

interface Propietario {
  id: string;
  codigo: string;
  nombre: string;
  identificacion: string;
  telefono: string;
  email: string;
  direccion: string;
  mascotas: MascotaResumen[];
  saldoPendiente: number;
  estado: "Activo" | "Inactivo";
}

const propietariosMock: Propietario[] = [
  {
    id: "1",
    codigo: "PROP-001",
    nombre: "Carlos Mendoza",
    identificacion: "1718492031",
    telefono: "099 123 4567",
    email: "carlos.mendoza@email.com",
    direccion: "Av. Interoceánica y Oswaldo Guayasamín",
    mascotas: [
      { id: "1", nombre: "Max", especie: "Perro" },
      { id: "6", nombre: "Bruno", especie: "Perro" },
    ],
    saldoPendiente: 0,
    estado: "Activo",
  },
  {
    id: "2",
    codigo: "PROP-002",
    nombre: "Ana Lucía Torres",
    identificacion: "1722904815",
    telefono: "098 765 4321",
    email: "analucia.torres@email.com",
    direccion: "Sector La Primavera, Calle B",
    mascotas: [{ id: "2", nombre: "Luna", especie: "Gato" }],
    saldoPendiente: 35.5,
    estado: "Activo",
  },
  {
    id: "3",
    codigo: "PROP-003",
    nombre: "Javier Paredes",
    identificacion: "0918374650",
    telefono: "099 888 7766",
    email: "jparedes@email.com",
    direccion: "Urb. El Bosque, Casa 14",
    mascotas: [{ id: "3", nombre: "Rocky", especie: "Perro" }],
    saldoPendiente: 0,
    estado: "Activo",
  },
  {
    id: "4",
    codigo: "PROP-004",
    nombre: "Sofía Zambrano",
    identificacion: "1715092834",
    telefono: "097 444 3322",
    email: "sofia.zambrano@email.com",
    direccion: "Av. República del Salvador",
    mascotas: [
      { id: "4", nombre: "Mía", especie: "Gato" },
      { id: "7", nombre: "Simba", especie: "Gato" },
      { id: "8", nombre: "Kira", especie: "Perro" },
    ],
    saldoPendiente: 0,
    estado: "Activo",
  },
  {
    id: "5",
    codigo: "PROP-005",
    nombre: "Valeria Cedeño",
    identificacion: "1309485712",
    telefono: "096 111 2233",
    email: "vcedeno@email.com",
    direccion: "Sector Cumbayá Centro",
    mascotas: [{ id: "5", nombre: "Copito", especie: "Otro" }],
    saldoPendiente: 15.0,
    estado: "Inactivo",
  },
];

const filtrosEstado = ["Todos", "Activo", "Con saldo", "Inactivo"] as const;

export default function PropietariosPage() {
  const [busqueda, setBusqueda] = useState("");
  const [estadoFiltro, setEstadoFiltro] =
    useState<(typeof filtrosEstado)[number]>("Todos");

  const propietariosFiltrados = propietariosMock.filter((prop) => {
    const coincideEstado =
      estadoFiltro === "Todos"
        ? true
        : estadoFiltro === "Con saldo"
        ? prop.saldoPendiente > 0
        : prop.estado === estadoFiltro;

    const texto = busqueda.toLowerCase();
    const coincideTexto =
      prop.nombre.toLowerCase().includes(texto) ||
      prop.codigo.toLowerCase().includes(texto) ||
      prop.identificacion.includes(texto) ||
      prop.telefono.includes(texto) ||
      prop.mascotas.some((m) => m.nombre.toLowerCase().includes(texto));

    return coincideEstado && coincideTexto;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Propietarios"
        description="Gestión de clientes, datos de facturación y mascotas asociadas."
      >
        <Link
          href="/propietarios/nuevo"
          className={cn(
            ButtonVariants({ variant: "default" }),
            "gap-2 bg-teal-600 text-white hover:bg-teal-700"
          )}
        >
          <Plus className="size-4" />
          Nuevo propietario
        </Link>
      </PageHeader>

      <Card className="shadow-xs">
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre, cédula, teléfono o mascota..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="pl-9"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {filtrosEstado.map((filtro) => (
                <Button
                  key={filtro}
                  type="button"
                  size="sm"
                  variant={estadoFiltro === filtro ? "default" : "outline"}
                  onClick={() => setEstadoFiltro(filtro)}
                  className={cn(
                    "h-8 text-xs",
                    estadoFiltro === filtro &&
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
          {propietariosFiltrados.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12 text-center">
              <Users className="mb-2 size-8 text-muted-foreground/60" />
              <p className="font-heading font-semibold">
                No se encontraron propietarios
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Prueba buscando por otro nombre, número de identificación o mascota.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow className="border-b border-teal-500/20 bg-teal-500/[0.07] hover:bg-teal-500/[0.07] dark:bg-teal-500/[0.12] dark:hover:bg-teal-500/[0.12]">
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                      Código
                      </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                      Propietario
                      </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200 hidden md:table-cell">
                      Contacto
                    </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                      Mascotas
                    </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200 hidden lg:table-cell">
                      Saldo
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
                  {propietariosFiltrados.map((prop) => (
                    <TableRow key={prop.id}>
                      {/* Código cliente */}
                      <TableCell className="font-mono text-xs font-medium text-muted-foreground">
                        {prop.codigo}
                      </TableCell>

                      {/* Nombre, cédula/Ruc y dirección */}
                      <TableCell>
                        <div>
                          <Link
                            href={`/propietarios/${prop.id}`}
                            className="font-semibold hover:text-teal-600 hover:underline dark:hover:text-teal-400"
                          >
                            {prop.nombre}
                          </Link>
                          <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1 font-mono">
                              <IdCard className="size-3" />
                              {prop.identificacion}
                            </span>
                            <span className="hidden items-center gap-1 xl:flex">
                              <MapPin className="size-3" />
                              {prop.direccion}
                            </span>
                          </div>
                        </div>
                      </TableCell>

                      {/* Teléfono y correo */}
                      <TableCell className="hidden md:table-cell">
                        <div className="space-y-0.5 text-xs">
                          <p className="flex items-center gap-1.5 font-mono">
                            <Phone className="size-3 text-muted-foreground" />
                            {prop.telefono}
                          </p>
                          <p className="flex items-center gap-1.5 text-muted-foreground">
                            <Mail className="size-3" />
                            {prop.email}
                          </p>
                        </div>
                      </TableCell>

                      {/* Badges clicables de las mascotas del propietario */}
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {prop.mascotas.map((mascota) => (
                            <Link
                              key={mascota.id}
                              href={`/pacientes/${mascota.id}`}
                              title={`Ver expediente de ${mascota.nombre}`}
                            >
                              <Badge
                                variant="secondary"
                                className="gap-1 text-xs font-normal hover:bg-teal-500/15 hover:text-teal-700 dark:hover:text-teal-300"
                              >
                                <PawPrint className="size-3 text-teal-600 dark:text-teal-400" />
                                {mascota.nombre}
                              </Badge>
                            </Link>
                          ))}
                        </div>
                      </TableCell>

                      {/* Saldo pendiente */}
                      <TableCell className="hidden font-mono text-xs lg:table-cell">
                        {prop.saldoPendiente > 0 ? (
                          <span className="font-semibold text-amber-600 dark:text-amber-400">
                            ${prop.saldoPendiente.toFixed(2)}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">$0.00</span>
                        )}
                      </TableCell>

                      {/* Estado */}
                      <TableCell>
                        {prop.estado === "Activo" ? (
                          <Badge className="bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300">
                            Activo
                          </Badge>
                        ) : (
                          <Badge variant="secondary">Inactivo</Badge>
                        )}
                      </TableCell>

                      {/* Acciones */}
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Link
                            href={`/propietarios/${prop.id}`}
                            title="Ver ficha del propietario"
                            className={cn(
                              ButtonVariants({ variant: "ghost", size: "icon" }),
                              "size-8"
                            )}
                          >
                            <Eye className="size-4" />
                            <span className="sr-only">Ver propietario</span>
                          </Link>
                          <Link
                            href={`/pacientes/nuevo?propietario=${prop.id}`}
                            title="Agregar mascota a este propietario"
                            className={cn(
                              ButtonVariants({ variant: "ghost", size: "icon" }),
                              "size-8 text-teal-600 hover:text-teal-700 dark:text-teal-400"
                            )}
                          >
                            <PawPrint className="size-4" />
                            <span className="sr-only">Agregar mascota</span>
                          </Link>
                          <Link
                            href={`/propietarios/${prop.id}/editar`}
                            title="Editar propietario"
                            className={cn(
                              ButtonVariants({ variant: "ghost", size: "icon" }),
                              "size-8"
                            )}
                          >
                            <Pencil className="size-4" />
                            <span className="sr-only">Editar propietario</span>
                          </Link>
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