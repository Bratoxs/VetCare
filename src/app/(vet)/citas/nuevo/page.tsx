"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Calendar,
  Clock,
  PawPrint,
  User,
  Phone,
  Stethoscope,
  FileText,
  Plus,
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

// Datos de prueba para vincular paciente -> propietario automáticamente
const pacientesDisponibles = [
  {
    id: "1",
    codigo: "PAC-001",
    nombre: "Max",
    especie: "Perro · Golden Retriever",
    propietario: "Carlos Mendoza",
    telefono: "099 123 4567",
  },
  {
    id: "2",
    codigo: "PAC-002",
    nombre: "Luna",
    especie: "Gato · Siamés",
    propietario: "Ana Lucía Torres",
    telefono: "098 765 4321",
  },
  {
    id: "3",
    codigo: "PAC-003",
    nombre: "Rocky",
    especie: "Perro · Bulldog Francés",
    propietario: "Javier Paredes",
    telefono: "099 888 7766",
  },
  {
    id: "4",
    codigo: "PAC-004",
    nombre: "Mía",
    especie: "Gato · Persa",
    propietario: "Sofía Zambrano",
    telefono: "097 444 3322",
  },
  {
    id: "5",
    codigo: "PAC-005",
    nombre: "Copito",
    especie: "Otro · Conejo Cabeza de León",
    propietario: "Valeria Cedeño",
    telefono: "096 111 2233",
  },
];

const veterinariosDisponibles = [
  { id: "1", nombre: "Dr. Marco Bravo", especialidad: "Medicina Interna y Cirugía" },
  { id: "2", nombre: "Dra. Camila Ortiz", especialidad: "Dermatología y Felinos" },
  { id: "3", nombre: "Dr. Esteban Salazar", especialidad: "Traumatología" },
];

const horariosSugeridos = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
];

function NuevaCitaForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pacienteQuery = searchParams.get("paciente") ?? "";

  const [guardando, setGuardando] = useState(false);
  const [formData, setFormData] = useState({
    pacienteId: pacienteQuery,
    veterinarioId: "1",
    tipoCita: "Consulta General",
    fecha: "2026-12-08",
    hora: "10:00",
    duracion: "30",
    estado: "Programada",
    motivo: "",
    notasRecepcion: "",
  });

  const pacienteSeleccionado = pacientesDisponibles.find(
    (p) => p.id === formData.pacienteId
  );

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGuardando(true);

    setTimeout(() => {
      console.log("Cita agendada:", formData);
      setGuardando(false);
      router.push("/citas");
    }, 500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Columna izquierda: Paciente, Médico y Motivo (8 cols) */}
        <div className="space-y-6 lg:col-span-8">
          {/* Tarjeta 1: Selección de Paciente */}
          <Card className="shadow-xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <PawPrint className="size-4 text-teal-600 dark:text-teal-400" />
                Paciente y Propietario
              </CardTitle>
              <CardDescription>
                Selecciona la mascota para vincular automáticamente los datos de contacto del dueño.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                <div className="flex-1 space-y-2">
                  <Label htmlFor="paciente">
                    Seleccionar mascota <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.pacienteId}
                    onValueChange={(val) => handleChange("pacienteId", val ?? "")}
                    required
                  >
                    <SelectTrigger id="paciente">
                      <SelectValue placeholder="Elige un paciente registrado..." />
                    </SelectTrigger>
                    <SelectContent>
                      {pacientesDisponibles.map((pac) => (
                        <SelectItem key={pac.id} value={pac.id}>
                          {pac.nombre} ({pac.codigo}) — {pac.propietario}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Link
                  href="/pacientes/nuevo"
                  className={cn(
                    ButtonVariants({ variant: "outline" }),
                    "gap-1.5 shrink-0"
                  )}
                >
                  <Plus className="size-4" />
                  Nuevo paciente
                </Link>
              </div>

              {/* Resumen automático del propietario cuando se selecciona un paciente */}
              {pacienteSeleccionado && (
                <div className="grid gap-3 rounded-lg border bg-muted/40 p-3 text-xs sm:grid-cols-3">
                  <div>
                    <span className="text-muted-foreground">Especie / Raza</span>
                    <p className="mt-0.5 font-medium">
                      {pacienteSeleccionado.especie}
                    </p>
                  </div>
                  <div>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <User className="size-3" />
                      Propietario
                    </span>
                    <p className="mt-0.5 font-semibold">
                      {pacienteSeleccionado.propietario}
                    </p>
                  </div>
                  <div>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Phone className="size-3" />
                      Teléfono
                    </span>
                    <p className="mt-0.5 font-mono font-medium">
                      {pacienteSeleccionado.telefono}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tarjeta 2: Asignación Médica y Motivo */}
          <Card className="shadow-xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <Stethoscope className="size-4 text-teal-600 dark:text-teal-400" />
                Detalles de la Atención
              </CardTitle>
              <CardDescription>
                Asigna el profesional veterinario, tipo de servicio y motivo de consulta.
              </CardDescription>
            </CardHeader>

            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="veterinario">
                  Veterinario asignado <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.veterinarioId}
                  onValueChange={(val) =>
                    handleChange("veterinarioId", val ?? "1")
                  }
                >
                  <SelectTrigger id="veterinario">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {veterinariosDisponibles.map((vet) => (
                      <SelectItem key={vet.id} value={vet.id}>
                        {vet.nombre}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tipoCita">Tipo de atención</Label>
                <Select
                  value={formData.tipoCita}
                  onValueChange={(val) =>
                    handleChange("tipoCita", val ?? "Consulta General")
                  }
                >
                  <SelectTrigger id="tipoCita">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Consulta General">
                      Consulta General
                    </SelectItem>
                    <SelectItem value="Vacunación">
                      Vacunación / Desparasitación
                    </SelectItem>
                    <SelectItem value="Control">
                      Control / Seguimiento
                    </SelectItem>
                    <SelectItem value="Cirugía">
                      Procedimiento / Cirugía
                    </SelectItem>
                    <SelectItem value="Emergencia">
                      Urgencia / Emergencia
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="motivo">
                  Motivo de la cita <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="motivo"
                  placeholder="Ej. Refuerzo vacuna Séxtuple, revisión dermatológica, control post-operatorio..."
                  value={formData.motivo}
                  onChange={(e) => handleChange("motivo", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label
                  htmlFor="notasRecepcion"
                  className="flex items-center gap-1.5"
                >
                  <FileText className="size-3.5 text-muted-foreground" />
                  Indicaciones previas / Notas de recepción
                </Label>
                <Textarea
                  id="notasRecepcion"
                  rows={3}
                  placeholder="Ej. Indicar ayuno de 8 horas para exámenes de sangre, traer carnet de vacunas..."
                  value={formData.notasRecepcion}
                  onChange={(e) =>
                    handleChange("notasRecepcion", e.target.value)
                  }
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Columna derecha: Fecha, Hora y Confirmación (4 cols) */}
        <div className="space-y-6 lg:col-span-4">
          <Card className="shadow-xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <Calendar className="size-4 text-teal-600 dark:text-teal-400" />
                Fecha y Horario
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fecha">
                  Fecha del turno <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="fecha"
                  type="date"
                  value={formData.fecha}
                  onChange={(e) => handleChange("fecha", e.target.value)}
                  className="font-mono text-xs"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="hora" className="flex items-center gap-1">
                    <Clock className="size-3.5 text-muted-foreground" />
                    Hora <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="hora"
                    type="time"
                    value={formData.hora}
                    onChange={(e) => handleChange("hora", e.target.value)}
                    className="font-mono text-xs"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duracion">Duración</Label>
                  <Select
                    value={formData.duracion}
                    onValueChange={(val) =>
                      handleChange("duracion", val ?? "30")
                    }
                  >
                    <SelectTrigger id="duracion" className="font-mono text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 min</SelectItem>
                      <SelectItem value="30">30 min</SelectItem>
                      <SelectItem value="45">45 min</SelectItem>
                      <SelectItem value="60">60 min</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Atajos rápidos de bloques horarios */}
              <div className="space-y-2 pt-1">
                <span className="text-xs font-medium text-muted-foreground">
                  Horarios frecuentes:
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {horariosSugeridos.map((horaItem) => (
                    <Button
                      key={horaItem}
                      type="button"
                      size="sm"
                      variant={formData.hora === horaItem ? "default" : "outline"}
                      onClick={() => handleChange("hora", horaItem)}
                      className={cn(
                        "h-7 px-1 font-mono text-[11px]",
                        formData.hora === horaItem &&
                          "bg-teal-600 text-white hover:bg-teal-700"
                      )}
                    >
                      {horaItem}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <Label htmlFor="estado">Estado inicial</Label>
                <Select
                  value={formData.estado}
                  onValueChange={(val) =>
                    handleChange("estado", val ?? "Programada")
                  }
                >
                  <SelectTrigger id="estado">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Programada">Programada</SelectItem>
                    <SelectItem value="En espera">
                      En espera (paciente ya llegó)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Tarjeta de guardado */}
          <Card className="border-teal-500/20 bg-teal-500/[0.03] shadow-xs">
            <CardContent className="space-y-3 pt-6">
              <p className="text-xs text-muted-foreground">
                La cita aparecerá de inmediato en la agenda diaria del doctor
                seleccionado.
              </p>

              <div className="flex flex-col gap-2 pt-2">
                <Button
                  type="submit"
                  disabled={guardando}
                  className="w-full gap-2 bg-teal-600 text-white hover:bg-teal-700"
                >
                  <Save className="size-4" />
                  {guardando ? "Agendando cita..." : "Confirmar cita"}
                </Button>

                <Link
                  href="/citas"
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

export default function NuevaCitaPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Agendar Nueva Cita"
        description="Programa un turno médico y asígnalo a un veterinario disponible."
      >
        <Link
          href="/citas"
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <ArrowLeft className="size-4" />
          Volver a agenda
        </Link>
      </PageHeader>

      <Suspense
        fallback={
          <div className="text-sm text-muted-foreground">
            Cargando formulario de agenda...
          </div>
        }
      >
        <NuevaCitaForm />
      </Suspense>
    </div>
  );
}