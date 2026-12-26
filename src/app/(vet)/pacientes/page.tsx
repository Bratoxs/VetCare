"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  PawPrint,
  Dog,
  Cat,
  Eye,
  FileText,
  Pencil,
  Phone,
  Weight,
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

interface Paciente {
  id: string;
  codigo: string;
  nombre: string;
  especie: "Perro" | "Gato" | "Otro";
  raza: string;
  sexo: "Macho" | "Hembra";
  edad: string;
  peso: string;
  propietario: string;
  telefono: string;
  ultimaVisita: string;
  estado: "Activo" | "En tratamiento" | "Inactivo";
}

const pacientesMock: Paciente[] = [
  {
    id: "1",
    codigo: "PAC-001",
    nombre: "Max",
    especie: "Perro",
    raza: "Golden Retriever",
    sexo: "Macho",
    edad: "3 años",
    peso: "28.5 kg",
    propietario: "Carlos Mendoza",
    telefono: "099 123 4567",
    ultimaVisita: "02 Dic 2026",
    estado: "Activo",
  },
  {
    id: "2",
    codigo: "PAC-002",
    nombre: "Luna",
    especie: "Gato",
    raza: "Siamés",
    sexo: "Hembra",
    edad: "2 años",
    peso: "4.2 kg",
    propietario: "Ana Lucía Torres",
    telefono: "098 765 4321",
    ultimaVisita: "05 Dic 2026",
    estado: "En tratamiento",
  },
  {
    id: "3",
    codigo: "PAC-003",
    nombre: "Rocky",
    especie: "Perro",
    raza: "Bulldog Francés",
    sexo: "Macho",
    edad: "4 años",
    peso: "13.0 kg",
    propietario: "Javier Paredes",
    telefono: "099 888 7766",
    ultimaVisita: "28 Nov 2026",
    estado: "Activo",
  },
  {
    id: "4",
    codigo: "PAC-004",
    nombre: "Mía",
    especie: "Gato",
    raza: "Persa",
    sexo: "Hembra",
    edad: "1 año",
    peso: "3.8 kg",
    propietario: "Sofía Zambrano",
    telefono: "097 444 3322",
    ultimaVisita: "15 Nov 2026",
    estado: "Activo",
  },
  {
    id: "5",
    codigo: "PAC-005",
    nombre: "Copito",
    especie: "Otro",
    raza: "Conejo Cabeza de León",
    sexo: "Macho",
    edad: "8 meses",
    peso: "1.6 kg",
    propietario: "Valeria Cedeño",
    telefono: "096 111 2233",
    ultimaVisita: "10 Oct 2026",
    estado: "Inactivo",
  },
];

const filtrosEspecie = ["Todos", "Perro", "Gato", "Otro"] as const;

function getEspecieIcon(especie: Paciente["especie"]) {
  switch (especie) {
    case "Perro":
      return <Dog className="size-4 text-teal-600 dark:text-teal-400" />;
    case "Gato":
      return <Cat className="size-4 text-indigo-600 dark:text-indigo-400" />;
    default:
      return <PawPrint className="size-4 text-amber-600 dark:text-amber-400" />;
  }
}

function getEstadoBadge(estado: Paciente["estado"]) {
  switch (estado) {
    case "Activo":
      return (
        <Badge className="bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300">
          Activo
        </Badge>
      );
    case "En tratamiento":
      return (
        <Badge className="bg-amber-500/15 text-amber-700 hover:bg-amber-500/20 dark:text-amber-300">
          En tratamiento
        </Badge>
      );
    default:
      return <Badge variant="secondary">Inactivo</Badge>;
  }
}

export default function PacientesPage() {
  const [busqueda, setBusqueda] = useState("");
  const [especieFiltro, setEspecieFiltro] =
    useState<(typeof filtrosEspecie)[number]>("Todos");

  const pacientesFiltrados = pacientesMock.filter((paciente) => {
    const coincideEspecie =
      especieFiltro === "Todos" || paciente.especie === especieFiltro;

    const texto = busqueda.toLowerCase();
    const coincideTexto =
      paciente.nombre.toLowerCase().includes(texto) ||
      paciente.codigo.toLowerCase().includes(texto) ||
      paciente.raza.toLowerCase().includes(texto) ||
      paciente.propietario.toLowerCase().includes(texto);

    return coincideEspecie && coincideTexto;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Pacientes"
        description="Directorio clínico de mascotas registradas y acceso rápido a sus expedientes."
      >
        <Link
          href="/pacientes/nuevo"
          className={cn(
            ButtonVariants({ variant: "default" }),
            "gap-2 bg-teal-600 text-white hover:bg-teal-700"
          )}
        >
          <Plus className="size-4" />
          Registrar paciente
        </Link>
      </PageHeader>

      <Card className="shadow-xs">
        <CardHeader className="pb-4">
          {/* Barra de búsqueda y filtros por especie */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar por mascota, código, raza o dueño..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="pl-9"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {filtrosEspecie.map((especie) => (
                <Button
                  key={especie}
                  type="button"
                  size="sm"
                  variant={especieFiltro === especie ? "default" : "outline"}
                  onClick={() => setEspecieFiltro(especie)}
                  className={cn(
                    "h-8 text-xs",
                    especieFiltro === especie &&
                      "bg-teal-600 text-white hover:bg-teal-700"
                  )}
                >
                  {especie}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {pacientesFiltrados.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12 text-center">
              <PawPrint className="mb-2 size-8 text-muted-foreground/60" />
              <p className="font-heading font-semibold">
                No se encontraron pacientes
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Intenta con otro término de búsqueda o cambia el filtro de especie.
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
                      Paciente
                    </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                      Datos físicos
                    </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                      Propietario
                    </TableHead>
                    <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                      Última visita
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
                  {pacientesFiltrados.map((paciente) => (
                    <TableRow key={paciente.id}>
                      {/* Código clínico en JetBrains Mono */}
                      <TableCell className="font-mono text-xs font-medium text-muted-foreground">
                        {paciente.codigo}
                      </TableCell>

                      {/* Nombre, especie y raza */}
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                            {getEspecieIcon(paciente.especie)}
                          </div>
                          <div>
                            <Link
                              href={`/pacientes/${paciente.id}`}
                              className="font-semibold hover:text-teal-600 hover:underline dark:hover:text-teal-400"
                            >
                              {paciente.nombre}
                            </Link>
                            <p className="text-xs text-muted-foreground">
                              {paciente.especie} · {paciente.raza}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      {/* Sexo, edad y peso (oculto en pantallas muy pequeñas) */}
                      <TableCell className="hidden md:table-cell">
                        <div className="text-xs">
                          <p>
                            {paciente.sexo} · {paciente.edad}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1 font-mono text-muted-foreground">
                            <Weight className="size-3" />
                            {paciente.peso}
                          </p>
                        </div>
                      </TableCell>

                      {/* Propietario y teléfono */}
                      <TableCell>
                        <div className="text-xs">
                          <p className="font-medium">{paciente.propietario}</p>
                          <p className="mt-0.5 flex items-center gap-1 font-mono text-muted-foreground">
                            <Phone className="size-3" />
                            {paciente.telefono}
                          </p>
                        </div>
                      </TableCell>

                      {/* Última visita */}
                      <TableCell className="hidden font-mono text-xs text-muted-foreground lg:table-cell">
                        {paciente.ultimaVisita}
                      </TableCell>

                      {/* Estado */}
                      <TableCell>{getEstadoBadge(paciente.estado)}</TableCell>

                      {/* Acciones rápidas */}
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Link
                            href={`/pacientes/${paciente.id}`}
                            title="Ver expediente"
                            className={cn(
                              ButtonVariants({ variant: "ghost", size: "icon" }),
                              "size-8"
                            )}
                          >
                            <Eye className="size-4" />
                            <span className="sr-only">Ver expediente</span>
                          </Link>
                          <Link
                            href={`/historial/nuevo?paciente=${paciente.id}`}
                            title="Nueva consulta"
                            className={cn(
                              ButtonVariants({ variant: "ghost", size: "icon" }),
                              "size-8 text-teal-600 hover:text-teal-700 dark:text-teal-400"
                            )}
                          >
                            <FileText className="size-4" />
                            <span className="sr-only">Nueva consulta</span>
                          </Link>
                          <Link
                            href={`/pacientes/${paciente.id}/editar`}
                            title="Editar paciente"
                            className={cn(
                              ButtonVariants({ variant: "ghost", size: "icon" }),
                              "size-8"
                            )}
                          >
                            <Pencil className="size-4" />
                            <span className="sr-only">Editar paciente</span>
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