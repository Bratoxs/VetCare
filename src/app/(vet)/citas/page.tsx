"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  Search,
  Stethoscope,
  User,
  PawPrint,
  CheckCircle2,
  XCircle,
  Play,
  Phone,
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
} from "@/components";

import { cn } from "@/lib/utils";

type EstadoCita =
  | "Programada"
  | "En espera"
  | "En consulta"
  | "Completada"
  | "Cancelada";

interface Cita {
  id: string;
  fecha: string;
  hora: string;
  duracion: string;
  pacienteId: string;
  paciente: string;
  especie: "Perro" | "Gato" | "Otro";
  raza: string;
  propietario: string;
  telefono: string;
  veterinario: string;
  motivo: string;
  estado: EstadoCita;
}

const citasMock: Cita[] = [
  {
    id: "1",
    fecha: "2026-12-06",
    hora: "09:00",
    duracion: "30 min",
    pacienteId: "1",
    paciente: "Max",
    especie: "Perro",
    raza: "Golden Retriever",
    propietario: "Carlos Mendoza",
    telefono: "099 123 4567",
    veterinario: "Dr. Marco Bravo",
    motivo: "Vacunación anual (Séxtuple)",
    estado: "Completada",
  },
  {
    id: "2",
    fecha: "2026-12-06",
    hora: "09:45",
    duracion: "30 min",
    pacienteId: "2",
    paciente: "Luna",
    especie: "Gato",
    raza: "Siamés",
    propietario: "Ana Lucía Torres",
    telefono: "098 765 4321",
    veterinario: "Dr. Marco Bravo",
    motivo: "Control post-operatorio esterilización",
    estado: "En consulta",
  },
  {
    id: "3",
    fecha: "2026-12-06",
    hora: "10:30",
    duracion: "45 min",
    pacienteId: "3",
    paciente: "Rocky",
    especie: "Perro",
    raza: "Bulldog Francés",
    propietario: "Javier Paredes",
    telefono: "099 888 7766",
    veterinario: "Dr. Marco Bravo",
    motivo: "Revisión dermatológica y alergia",
    estado: "En espera",
  },
  {
    id: "4",
    fecha: "2026-12-06",
    hora: "11:30",
    duracion: "30 min",
    pacienteId: "4",
    paciente: "Mía",
    especie: "Gato",
    raza: "Persa",
    propietario: "Sofía Zambrano",
    telefono: "097 444 3322",
    veterinario: "Dra. Camila Ortiz",
    motivo: "Desparasitación interna y externa",
    estado: "Programada",
  },
  {
    id: "5",
    fecha: "2026-12-06",
    hora: "14:30",
    duracion: "60 min",
    pacienteId: "5",
    paciente: "Copito",
    especie: "Otro",
    raza: "Conejo Cabeza de León",
    propietario: "Valeria Cedeño",
    telefono: "096 111 2233",
    veterinario: "Dr. Marco Bravo",
    motivo: "Chequeo dental y corte de uñas",
    estado: "Programada",
  },
  {
    id: "6",
    fecha: "2026-12-06",
    hora: "16:00",
    duracion: "30 min",
    pacienteId: "6",
    paciente: "Bruno",
    especie: "Perro",
    raza: "Beagle",
    propietario: "Carlos Mendoza",
    telefono: "099 123 4567",
    veterinario: "Dra. Camila Ortiz",
    motivo: "Limpieza de oídos",
    estado: "Cancelada",
  },
];

const filtrosEstado: ("Todas" | EstadoCita)[] = [
  "Todas",
  "En espera",
  "En consulta",
  "Programada",
  "Completada",
  "Cancelada",
];

function getEstadoBadge(estado: EstadoCita) {
  switch (estado) {
    case "En consulta":
      return (
        <Badge className="bg-teal-500/15 text-teal-700 hover:bg-teal-500/20 dark:text-teal-300">
          En consulta
        </Badge>
      );
    case "En espera":
      return (
        <Badge className="bg-amber-500/15 text-amber-700 hover:bg-amber-500/20 dark:text-amber-300">
          En espera
        </Badge>
      );
    case "Completada":
      return (
        <Badge className="bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300">
          Completada
        </Badge>
      );
    case "Cancelada":
      return (
        <Badge className="bg-red-500/15 text-red-700 hover:bg-red-500/20 dark:text-red-300">
          Cancelada
        </Badge>
      );
    default:
      return <Badge variant="secondary">Programada</Badge>;
  }
}

export default function CitasPage() {
  const [citas, setCitas] = useState<Cita[]>(citasMock);
  const [fechaSeleccionada, setFechaSeleccionada] = useState("2026-12-06");
  const [busqueda, setBusqueda] = useState("");
  const [estadoFiltro, setEstadoFiltro] = useState<"Todas" | EstadoCita>("Todas");

  // Permite probar el flujo de estados directo en el maquetado
  const cambiarEstado = (id: string, nuevoEstado: EstadoCita) => {
    setCitas((prev) =>
      prev.map((c) => (c.id === id ? { ...c, estado: nuevoEstado } : c))
    );
  };

  const cambiarDia = (dias: number) => {
    const [year, month, day] = fechaSeleccionada.split("-").map(Number);
    const fecha = new Date(year, month - 1, day + dias);
    const yyyy = fecha.getFullYear();
    const mm = String(fecha.getMonth() + 1).padStart(2, "0");
    const dd = String(fecha.getDate()).padStart(2, "0");
    setFechaSeleccionada(`${yyyy}-${mm}-${dd}`);
  };

  const citasFiltradas = citas.filter((cita) => {
    const coincideEstado =
      estadoFiltro === "Todas" || cita.estado === estadoFiltro;

    const texto = busqueda.toLowerCase();
    const coincideTexto =
      cita.paciente.toLowerCase().includes(texto) ||
      cita.propietario.toLowerCase().includes(texto) ||
      cita.motivo.toLowerCase().includes(texto) ||
      cita.veterinario.toLowerCase().includes(texto);

    return coincideEstado && coincideTexto;
  });

  // Contadores rápidos del día
  const totalHoy = citas.filter((c) => c.estado !== "Cancelada").length;
  const enSala = citas.filter(
    (c) => c.estado === "En espera" || c.estado === "En consulta"
  ).length;
  const completadas = citas.filter((c) => c.estado === "Completada").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Agenda de Citas"
        description="Control de turnos, sala de espera y asignación médica diaria."
      >
        <Link
          href="/citas/nueva"
          className={cn(
            ButtonVariants({ variant: "default" }),
            "gap-2 bg-teal-600 text-white hover:bg-teal-700"
          )}
        >
          <Plus className="size-4" />
          Nueva cita
        </Link>
      </PageHeader>

      {/* Barra de fecha y métricas rápidas del turno */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border bg-card p-4 shadow-xs lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => cambiarDia(-1)}
            aria-label="Día anterior"
            className="size-9"
          >
            <ChevronLeft className="size-4" />
          </Button>

          <div className="relative flex items-center">
            <CalendarIcon className="pointer-events-none absolute left-3 size-4 text-teal-600 dark:text-teal-400" />
            <Input
              type="date"
              value={fechaSeleccionada}
              onChange={(e) => setFechaSeleccionada(e.target.value)}
              className="w-[175px] pl-9 font-mono text-xs font-medium"
            />
          </div>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => cambiarDia(1)}
            aria-label="Día siguiente"
            className="size-9"
          >
            <ChevronRight className="size-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setFechaSeleccionada("2026-12-06")}
            className="text-xs text-teal-600 hover:text-teal-700 dark:text-teal-400"
          >
            Hoy
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-2 rounded-lg bg-muted/60 px-3 py-1.5">
            <span className="text-muted-foreground">Activas:</span>
            <span className="font-mono font-bold">{totalHoy}</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-amber-500/10 px-3 py-1.5 text-amber-700 dark:text-amber-300">
            <span>En clínica:</span>
            <span className="font-mono font-bold">{enSala}</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-emerald-700 dark:text-emerald-300">
            <span>Atendidas:</span>
            <span className="font-mono font-bold">{completadas}</span>
          </div>
        </div>
      </div>

      {/* Contenedor principal de filtros y línea de tiempo */}
      <Card className="shadow-xs">
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="relative w-full xl:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar por mascota, propietario, motivo o doctor..."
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

        <CardContent className="space-y-3">
          {citasFiltradas.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12 text-center">
              <CalendarIcon className="mb-2 size-8 text-muted-foreground/60" />
              <p className="font-heading font-semibold">
                No hay citas con ese filtro
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Cambia el estado seleccionado o agenda un nuevo turno para este día.
              </p>
            </div>
          ) : (
            citasFiltradas.map((cita) => (
              <div
                key={cita.id}
                className={cn(
                  "flex flex-col justify-between gap-4 rounded-xl border p-4 transition-colors lg:flex-row lg:items-center",
                  cita.estado === "En consulta" &&
                    "border-teal-500/40 bg-teal-500/[0.03]",
                  cita.estado === "Cancelada" && "opacity-65"
                )}
              >
                {/* Bloque izquierdo: Hora + Paciente + Motivo */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  {/* Bloque horario */}
                  <div className="flex shrink-0 items-center justify-between rounded-lg border bg-muted/40 px-3 py-2 sm:w-28 sm:flex-col sm:items-start sm:justify-center">
                    <div className="flex items-center gap-1.5 font-mono text-sm font-bold">
                      <Clock className="size-3.5 text-teal-600 dark:text-teal-400" />
                      {cita.hora}
                    </div>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {cita.duracion}
                    </span>
                  </div>

                  {/* Información clínica de la cita */}
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/pacientes/${cita.pacienteId}`}
                        className="flex items-center gap-1.5 font-heading text-base font-bold hover:text-teal-600 hover:underline dark:hover:text-teal-400"
                      >
                        <PawPrint className="size-4 text-teal-600 dark:text-teal-400" />
                        {cita.paciente}
                      </Link>
                      <span className="text-xs text-muted-foreground">
                        ({cita.especie} · {cita.raza})
                      </span>
                      {getEstadoBadge(cita.estado)}
                    </div>

                    <p className="text-sm font-medium text-foreground/90">
                      {cita.motivo}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="size-3" />
                        {cita.propietario}
                      </span>
                      <span className="flex items-center gap-1 font-mono">
                        <Phone className="size-3" />
                        {cita.telefono}
                      </span>
                      <span className="flex items-center gap-1 text-teal-700 dark:text-teal-400">
                        <Stethoscope className="size-3" />
                        {cita.veterinario}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bloque derecho: Acciones de flujo de recepción y consulta */}
                <div className="flex flex-wrap items-center justify-end gap-2 border-t pt-3 lg:border-t-0 lg:pt-0">
                  {cita.estado === "Programada" && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => cambiarEstado(cita.id, "En espera")}
                      className="h-8 gap-1.5 text-xs"
                    >
                      <Play className="size-3.5 text-amber-600" />
                      Pasar a espera
                    </Button>
                  )}

                  {(cita.estado === "Programada" ||
                    cita.estado === "En espera") && (
                    <Link
                      href={`/historial/nuevo?paciente=${cita.pacienteId}&cita=${cita.id}`}
                      onClick={() => cambiarEstado(cita.id, "En consulta")}
                      className={cn(
                        ButtonVariants({ variant: "default", size: "sm" }),
                        "h-8 gap-1.5 bg-teal-600 text-xs text-white hover:bg-teal-700"
                      )}
                    >
                      <Stethoscope className="size-3.5" />
                      Atender ahora
                    </Link>
                  )}

                  {cita.estado === "En consulta" && (
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => cambiarEstado(cita.id, "Completada")}
                      className="h-8 gap-1.5 bg-emerald-600 text-xs text-white hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="size-3.5" />
                      Finalizar consulta
                    </Button>
                  )}

                  {(cita.estado === "Programada" ||
                    cita.estado === "En espera") && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => cambiarEstado(cita.id, "Cancelada")}
                      className="h-8 gap-1 text-xs text-red-500 hover:bg-red-500/10 hover:text-red-600"
                    >
                      <XCircle className="size-3.5" />
                      Cancelar
                    </Button>
                  )}
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}