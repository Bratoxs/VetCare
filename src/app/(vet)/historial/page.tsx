"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  FileText,
  PawPrint,
  User,
  Stethoscope,
  Thermometer,
  Weight,
  Syringe,
  Scissors,
  HeartPulse,
  Eye,
  Pill,
  Calendar,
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

type TipoAtencion =
  | "Consulta General"
  | "Vacunación"
  | "Cirugía"
  | "Control"
  | "Emergencia";

interface RegistroClinico {
  id: string;
  codigo: string;
  fecha: string;
  hora: string;
  pacienteId: string;
  paciente: string;
  especie: "Perro" | "Gato" | "Otro";
  raza: string;
  propietario: string;
  veterinario: string;
  tipo: TipoAtencion;
  motivo: string;
  diagnostico: string;
  tratamientoResumen: string;
  peso: string;
  temperatura: string;
  proximoControl?: string;
}

const historialMock: RegistroClinico[] = [
  {
    id: "1",
    codigo: "HC-2026-0148",
    fecha: "06 Dic 2026",
    hora: "09:15",
    pacienteId: "1",
    paciente: "Max",
    especie: "Perro",
    raza: "Golden Retriever",
    propietario: "Carlos Mendoza",
    veterinario: "Dr. Marco Bravo",
    tipo: "Vacunación",
    motivo: "Refuerzo anual de vacuna Séxtuple",
    diagnostico: "Paciente clínicamente sano. Apto para inmunización.",
    tratamientoResumen: "Vacuna Séxtuple Canina (Lote #VX-892) vía subcutánea.",
    peso: "28.5 kg",
    temperatura: "38.4 °C",
    proximoControl: "06 Dic 2027",
  },
  {
    id: "2",
    codigo: "HC-2026-0147",
    fecha: "05 Dic 2026",
    hora: "16:30",
    pacienteId: "2",
    paciente: "Luna",
    especie: "Gato",
    raza: "Siamés",
    propietario: "Ana Lucía Torres",
    veterinario: "Dr. Marco Bravo",
    tipo: "Control",
    motivo: "Revisión de sutura post-ovariohisterectomía (día 7)",
    diagnostico: "Cicatrización limpia sin signos de inflamación ni secreción.",
    tratamientoResumen: "Limpieza con clorhexidina tópica y retiro de puntos.",
    peso: "4.2 kg",
    temperatura: "38.6 °C",
  },
  {
    id: "3",
    codigo: "HC-2026-0146",
    fecha: "04 Dic 2026",
    hora: "11:10",
    pacienteId: "3",
    paciente: "Rocky",
    especie: "Perro",
    raza: "Bulldog Francés",
    propietario: "Javier Paredes",
    veterinario: "Dra. Camila Ortiz",
    tipo: "Consulta General",
    motivo: "Prurito intenso y eritema en pliegues faciales y patas",
    diagnostico: "Dermatitis alérgica atópica con pioderma superficial leve.",
    tratamientoResumen:
      "Apoquel 5.4mg cada 12h por 14 días + Baños medicados con clorhexidina 2 veces/semana.",
    peso: "13.0 kg",
    temperatura: "38.7 °C",
    proximoControl: "18 Dic 2026",
  },
  {
    id: "4",
    codigo: "HC-2026-0145",
    fecha: "02 Dic 2026",
    hora: "18:45",
    pacienteId: "6",
    paciente: "Bruno",
    especie: "Perro",
    raza: "Beagle",
    propietario: "Carlos Mendoza",
    veterinario: "Dr. Marco Bravo",
    tipo: "Emergencia",
    motivo: "Vómitos agudos y decaimiento tras ingesta de cuerpo extraño",
    diagnostico: "Gastroenteritis aguda por indiscreción alimentaria (descartada obstrucción por RX).",
    tratamientoResumen:
      "Fluidoterapia Ringer Lactato IV, Maropitant 1mg/kg SC, Omeprazol 20mg VO cada 24h.",
    peso: "14.8 kg",
    temperatura: "39.1 °C",
    proximoControl: "05 Dic 2026",
  },
  {
    id: "5",
    codigo: "HC-2026-0144",
    fecha: "28 Nov 2026",
    hora: "10:00",
    pacienteId: "4",
    paciente: "Mía",
    especie: "Gato",
    raza: "Persa",
    propietario: "Sofía Zambrano",
    veterinario: "Dra. Camila Ortiz",
    tipo: "Cirugía",
    motivo: "Profilaxis dental ultrasónica y extracción de premolar fracturado",
    diagnostico: "Enfermedad periodontal grado II y fractura coronaria en pieza 107.",
    tratamientoResumen:
      "Exodoncia bajo anestesia inhalatoria + Meloxicam 0.05mg/kg por 4 días.",
    peso: "3.8 kg",
    temperatura: "38.2 °C",
    proximoControl: "05 Dic 2026",
  },
];

const filtrosTipo: ("Todos" | TipoAtencion)[] = [
  "Todos",
  "Consulta General",
  "Vacunación",
  "Control",
  "Cirugía",
  "Emergencia",
];

function getTipoBadge(tipo: TipoAtencion) {
  switch (tipo) {
    case "Vacunación":
      return (
        <Badge className="gap-1 bg-blue-500/15 text-blue-700 hover:bg-blue-500/20 dark:text-blue-300">
          <Syringe className="size-3" />
          Vacunación
        </Badge>
      );
    case "Cirugía":
      return (
        <Badge className="gap-1 bg-purple-500/15 text-purple-700 hover:bg-purple-500/20 dark:text-purple-300">
          <Scissors className="size-3" />
          Cirugía
        </Badge>
      );
    case "Emergencia":
      return (
        <Badge className="gap-1 bg-red-500/15 text-red-700 hover:bg-red-500/20 dark:text-red-300">
          <HeartPulse className="size-3" />
          Emergencia
        </Badge>
      );
    case "Control":
      return (
        <Badge className="gap-1 bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300">
          <Stethoscope className="size-3" />
          Control
        </Badge>
      );
    default:
      return (
        <Badge className="gap-1 bg-teal-500/15 text-teal-700 hover:bg-teal-500/20 dark:text-teal-300">
          <FileText className="size-3" />
          Consulta General
        </Badge>
      );
  }
}

export default function HistorialClinicoPage() {
  const [busqueda, setBusqueda] = useState("");
  const [tipoFiltro, setTipoFiltro] = useState<"Todos" | TipoAtencion>("Todos");

  const registrosFiltrados = historialMock.filter((reg) => {
    const coincideTipo = tipoFiltro === "Todos" || reg.tipo === tipoFiltro;

    const texto = busqueda.toLowerCase();
    const coincideTexto =
      reg.codigo.toLowerCase().includes(texto) ||
      reg.paciente.toLowerCase().includes(texto) ||
      reg.propietario.toLowerCase().includes(texto) ||
      reg.diagnostico.toLowerCase().includes(texto) ||
      reg.motivo.toLowerCase().includes(texto);

    return coincideTipo && coincideTexto;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Historial Clínico"
        description="Registro cronológico de consultas, diagnósticos, signos vitales y tratamientos."
      >
        <Link
          href="/historial/nuevo"
          className={cn(
            ButtonVariants({ variant: "default" }),
            "gap-2 bg-teal-600 text-white hover:bg-teal-700"
          )}
        >
          <Plus className="size-4" />
          Nueva consulta
        </Link>
      </PageHeader>

      <Card className="shadow-xs">
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="relative w-full xl:max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar por código HC, mascota, diagnóstico o dueño..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="pl-9"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {filtrosTipo.map((tipo) => (
                <Button
                  key={tipo}
                  type="button"
                  size="sm"
                  variant={tipoFiltro === tipo ? "default" : "outline"}
                  onClick={() => setTipoFiltro(tipo)}
                  className={cn(
                    "h-8 text-xs",
                    tipoFiltro === tipo &&
                      "bg-teal-600 text-white hover:bg-teal-700"
                  )}
                >
                  {tipo}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {registrosFiltrados.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12 text-center">
              <FileText className="mb-2 size-8 text-muted-foreground/60" />
              <p className="font-heading font-semibold">
                No se encontraron registros clínicos
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Prueba buscando por otro diagnóstico, mascota o cambia el tipo de atención.
              </p>
            </div>
          ) : (
            registrosFiltrados.map((registro) => (
              <article
                key={registro.id}
                className="rounded-xl border bg-card p-4 transition-colors hover:bg-muted/20"
              >
                {/* Encabezado de la ficha clínica */}
                <div className="flex flex-col justify-between gap-3 border-b pb-3 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-md bg-muted px-2 py-1 font-mono text-xs font-semibold text-foreground">
                      {registro.codigo}
                    </span>
                    {getTipoBadge(registro.tipo)}
                    <span className="font-mono text-xs text-muted-foreground">
                      {registro.fecha} · {registro.hora}
                    </span>
                  </div>

                  {/* Signos vitales + acción ver detalle */}
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1 rounded-md border bg-muted/30 px-2 py-1 font-mono text-xs">
                      <Weight className="size-3.5 text-teal-600 dark:text-teal-400" />
                      <span>{registro.peso}</span>
                    </div>
                    <div className="flex items-center gap-1 rounded-md border bg-muted/30 px-2 py-1 font-mono text-xs">
                      <Thermometer className="size-3.5 text-amber-600 dark:text-amber-400" />
                      <span>{registro.temperatura}</span>
                    </div>

                    <Link
                      href={`/historial/${registro.id}`}
                      className={cn(
                        ButtonVariants({ variant: "outline", size: "sm" }),
                        "h-8 gap-1.5 text-xs"
                      )}
                    >
                      <Eye className="size-3.5" />
                      Ver ficha
                    </Link>
                  </div>
                </div>

                {/* Cuerpo clínico: Paciente + Diagnóstico + Tratamiento */}
                <div className="mt-3 grid gap-4 lg:grid-cols-12">
                  {/* Columna Paciente y Doctor (4 cols) */}
                  <div className="space-y-1.5 lg:col-span-4">
                    <Link
                      href={`/pacientes/${registro.pacienteId}`}
                      className="inline-flex items-center gap-1.5 font-heading text-base font-bold hover:text-teal-600 hover:underline dark:hover:text-teal-400"
                    >
                      <PawPrint className="size-4 text-teal-600 dark:text-teal-400" />
                      {registro.paciente}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      {registro.especie} · {registro.raza}
                    </p>
                    <div className="pt-1 text-xs text-muted-foreground">
                      <p className="flex items-center gap-1.5">
                        <User className="size-3.5" />
                        Dueño: <span className="text-foreground">{registro.propietario}</span>
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5">
                        <Stethoscope className="size-3.5 text-teal-600 dark:text-teal-400" />
                        Atendió: <span className="text-foreground">{registro.veterinario}</span>
                      </p>
                    </div>
                  </div>

                  {/* Columna Motivo, Diagnóstico y Receta (8 cols) */}
                  <div className="space-y-2 rounded-lg bg-muted/30 p-3 text-xs lg:col-span-8">
                    <div>
                      <span className="font-semibold text-muted-foreground">
                        Motivo:{" "}
                      </span>
                      <span className="text-foreground">{registro.motivo}</span>
                    </div>

                    <div>
                      <span className="font-semibold text-muted-foreground">
                        Diagnóstico:{" "}
                      </span>
                      <span className="font-medium text-foreground">
                        {registro.diagnostico}
                      </span>
                    </div>

                    <div className="flex items-start gap-1.5 border-t pt-2 text-foreground/90">
                      <Pill className="mt-0.5 size-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                      <div>
                        <span className="font-semibold">Tratamiento / Prescripción: </span>
                        <span>{registro.tratamientoResumen}</span>
                      </div>
                    </div>

                    {registro.proximoControl && (
                      <div className="flex items-center gap-1.5 pt-1 font-mono text-[11px] text-teal-700 dark:text-teal-400">
                        <Calendar className="size-3" />
                        Próximo control sugerido: {registro.proximoControl}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}