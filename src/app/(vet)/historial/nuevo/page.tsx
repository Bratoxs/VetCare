"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Save,
  PawPrint,
  Stethoscope,
  Thermometer,
  Weight,
  HeartPulse,
  Wind,
  AlertTriangle,
  Pill,
  Plus,
  Trash2,
  Calendar,
  FileText,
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

interface PrescripcionItem {
  id: string;
  medicamento: string;
  dosis: string;
  frecuencia: string;
  duracion: string;
}

const pacientesDisponibles = [
  {
    id: "1",
    codigo: "PAC-001",
    nombre: "Max",
    especie: "Perro · Golden Retriever",
    propietario: "Carlos Mendoza",
    pesoAnterior: "28.5",
    alergias: "Sensibilidad cutánea a picadura de pulga; evitar sulfamidas.",
  },
  {
    id: "2",
    codigo: "PAC-002",
    nombre: "Luna",
    especie: "Gato · Siamés",
    propietario: "Ana Lucía Torres",
    pesoAnterior: "4.2",
    alergias: "",
  },
  {
    id: "3",
    codigo: "PAC-003",
    nombre: "Rocky",
    especie: "Perro · Bulldog Francés",
    propietario: "Javier Paredes",
    pesoAnterior: "13.0",
    alergias: "Alergia alimentaria al pollo.",
  },
  {
    id: "4",
    codigo: "PAC-004",
    nombre: "Mía",
    especie: "Gato · Persa",
    propietario: "Sofía Zambrano",
    pesoAnterior: "3.8",
    alergias: "",
  },
  {
    id: "5",
    codigo: "PAC-005",
    nombre: "Copito",
    especie: "Otro · Conejo Cabeza de León",
    propietario: "Valeria Cedeño",
    pesoAnterior: "1.6",
    alergias: "",
  },
];

function NuevaConsultaForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pacienteQuery = searchParams.get("paciente") ?? "";
  const citaQuery = searchParams.get("cita") ?? "";

  const pacienteInicial = pacientesDisponibles.find(
    (p) => p.id === pacienteQuery
  );

  const [guardando, setGuardando] = useState(false);
  const [formData, setFormData] = useState({
    pacienteId: pacienteQuery,
    citaId: citaQuery,
    tipoAtencion: "Consulta General",
    veterinario: "Dr. Marco Bravo",
    peso: pacienteInicial?.pesoAnterior ?? "",
    temperatura: "38.5",
    frecuenciaCardiaca: "",
    frecuenciaRespiratoria: "",
    motivo: "",
    anamnesis: "",
    examenFisico: "",
    diagnostico: "",
    indicacionesGenerales: "",
    proximoControl: "",
  });

  const [receta, setReceta] = useState<PrescripcionItem[]>([
    {
      id: "1",
      medicamento: "",
      dosis: "",
      frecuencia: "",
      duracion: "",
    },
  ]);

  const pacienteSeleccionado = pacientesDisponibles.find(
    (p) => p.id === formData.pacienteId
  );

  const handlePacienteChange = (nuevoId: string) => {
    const encontrado = pacientesDisponibles.find((p) => p.id === nuevoId);
    setFormData((prev) => ({
      ...prev,
      pacienteId: nuevoId,
      peso: encontrado?.pesoAnterior ?? prev.peso,
    }));
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const agregarMedicamento = () => {
    setReceta((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        medicamento: "",
        dosis: "",
        frecuencia: "",
        duracion: "",
      },
    ]);
  };

  const eliminarMedicamento = (id: string) => {
    if (receta.length === 1) {
      setReceta([
        { id: "1", medicamento: "", dosis: "", frecuencia: "", duracion: "" },
      ]);
      return;
    }
    setReceta((prev) => prev.filter((item) => item.id !== id));
  };

  const actualizarMedicamento = (
    id: string,
    field: keyof PrescripcionItem,
    value: string
  ) => {
    setReceta((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGuardando(true);

    const payload = {
      ...formData,
      receta: receta.filter((r) => r.medicamento.trim() !== ""),
    };

    setTimeout(() => {
      console.log("Registro clínico guardado:", payload);
      setGuardando(false);
      router.push("/historial");
    }, 500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Alerta automática si el paciente seleccionado tiene alergias registradas */}
      {pacienteSeleccionado?.alergias && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-amber-900 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="text-xs sm:text-sm">
            <span className="font-heading font-bold">
              Precaución · Alergias de {pacienteSeleccionado.nombre}:{" "}
            </span>
            <span>{pacienteSeleccionado.alergias}</span>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Columna izquierda: Evaluación médica y receta (8 cols) */}
        <div className="space-y-6 lg:col-span-8">
          {/* Tarjeta 1: Selección de Paciente y Tipo de Atención */}
          <Card className="shadow-xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <PawPrint className="size-4 text-teal-600 dark:text-teal-400" />
                Paciente y Tipo de Consulta
              </CardTitle>
              <CardDescription>
                Identifica al paciente atendido y clasifica el acto médico.
              </CardDescription>
            </CardHeader>

            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="paciente">
                  Paciente <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.pacienteId}
                  onValueChange={(val) => handlePacienteChange(val ?? "")}
                  required
                >
                  <SelectTrigger id="paciente">
                    <SelectValue placeholder="Selecciona la mascota en consulta..." />
                  </SelectTrigger>
                  <SelectContent>
                    {pacientesDisponibles.map((pac) => (
                      <SelectItem key={pac.id} value={pac.id}>
                        {pac.nombre} ({pac.codigo}) — Dueño: {pac.propietario}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tipoAtencion">Tipo de atención</Label>
                <Select
                  value={formData.tipoAtencion}
                  onValueChange={(val) =>
                    handleChange("tipoAtencion", val ?? "Consulta General")
                  }
                >
                  <SelectTrigger id="tipoAtencion">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Consulta General">
                      Consulta General
                    </SelectItem>
                    <SelectItem value="Vacunación">Vacunación</SelectItem>
                    <SelectItem value="Control">Control</SelectItem>
                    <SelectItem value="Cirugía">Cirugía</SelectItem>
                    <SelectItem value="Emergencia">Emergencia</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="veterinario">Médico responsable</Label>
                <Select
                  value={formData.veterinario}
                  onValueChange={(val) =>
                    handleChange("veterinario", val ?? "Dr. Marco Bravo")
                  }
                >
                  <SelectTrigger id="veterinario">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Dr. Marco Bravo">
                      Dr. Marco Bravo
                    </SelectItem>
                    <SelectItem value="Dra. Camila Ortiz">
                      Dra. Camila Ortiz
                    </SelectItem>
                    <SelectItem value="Dr. Esteban Salazar">
                      Dr. Esteban Salazar
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Tarjeta 2: Evaluación Clínica y Diagnóstico */}
          <Card className="shadow-xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <Stethoscope className="size-4 text-teal-600 dark:text-teal-400" />
                Anamnesis y Diagnóstico
              </CardTitle>
              <CardDescription>
                Registra los hallazgos clínicos y el diagnóstico presuntivo o definitivo.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="motivo">
                  Motivo de consulta <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="motivo"
                  placeholder="Ej. Decaimiento y pérdida de apetito desde hace 24 horas..."
                  value={formData.motivo}
                  onChange={(e) => handleChange("motivo", e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="anamnesis">Anamnesis / Síntomas</Label>
                  <Textarea
                    id="anamnesis"
                    rows={3}
                    placeholder="Antecedentes del cuadro actual, alimentación, estado de ánimo..."
                    value={formData.anamnesis}
                    onChange={(e) => handleChange("anamnesis", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="examenFisico">Exploración física</Label>
                  <Textarea
                    id="examenFisico"
                    rows={3}
                    placeholder="Mucosas, hidratación, palpación abdominal, auscultación..."
                    value={formData.examenFisico}
                    onChange={(e) =>
                      handleChange("examenFisico", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="diagnostico">
                  Diagnóstico clínico <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="diagnostico"
                  rows={2}
                  placeholder="Conclusión diagnóstica..."
                  value={formData.diagnostico}
                  onChange={(e) => handleChange("diagnostico", e.target.value)}
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Tarjeta 3: Prescripción / Receta Médica Dinámica */}
          <Card className="shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 font-heading text-base">
                  <Pill className="size-4 text-teal-600 dark:text-teal-400" />
                  Tratamiento y Receta Médica
                </CardTitle>
                <CardDescription>
                  Añade los fármacos, dosis y pautas de administración para el propietario.
                </CardDescription>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={agregarMedicamento}
                className="gap-1.5 text-xs"
              >
                <Plus className="size-3.5" />
                Añadir fármaco
              </Button>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-3">
                {receta.map((item, index) => (
                  <div
                    key={item.id}
                    className="grid gap-3 rounded-lg border bg-muted/20 p-3 sm:grid-cols-12"
                  >
                    <div className="space-y-1 sm:col-span-4">
                      <Label className="text-xs text-muted-foreground">
                        Fármaco / Producto #{index + 1}
                      </Label>
                      <Input
                        placeholder="Ej. Amoxicilina 250mg"
                        value={item.medicamento}
                        onChange={(e) =>
                          actualizarMedicamento(
                            item.id,
                            "medicamento",
                            e.target.value
                          )
                        }
                      />
                    </div>

                    <div className="space-y-1 sm:col-span-2">
                      <Label className="text-xs text-muted-foreground">
                        Dosis
                      </Label>
                      <Input
                        placeholder="1 tab / 2 ml"
                        value={item.dosis}
                        onChange={(e) =>
                          actualizarMedicamento(item.id, "dosis", e.target.value)
                        }
                      />
                    </div>

                    <div className="space-y-1 sm:col-span-3">
                      <Label className="text-xs text-muted-foreground">
                        Frecuencia
                      </Label>
                      <Input
                        placeholder="Cada 12 horas"
                        value={item.frecuencia}
                        onChange={(e) =>
                          actualizarMedicamento(
                            item.id,
                            "frecuencia",
                            e.target.value
                          )
                        }
                      />
                    </div>

                    <div className="flex items-end gap-1.5 sm:col-span-3">
                      <div className="flex-1 space-y-1">
                        <Label className="text-xs text-muted-foreground">
                          Duración
                        </Label>
                        <Input
                          placeholder="Por 7 días"
                          value={item.duracion}
                          onChange={(e) =>
                            actualizarMedicamento(
                              item.id,
                              "duracion",
                              e.target.value
                            )
                          }
                        />
                      </div>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => eliminarMedicamento(item.id)}
                        title="Quitar medicamento"
                        className="size-9 shrink-0 text-red-500 hover:bg-red-500/10 hover:text-red-600"
                      >
                        <Trash2 className="size-4" />
                        <span className="sr-only">Quitar</span>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-2">
                <Label
                  htmlFor="indicacionesGenerales"
                  className="flex items-center gap-1.5"
                >
                  <FileText className="size-3.5 text-muted-foreground" />
                  Indicaciones generales y cuidados en casa
                </Label>
                <Textarea
                  id="indicacionesGenerales"
                  rows={2}
                  placeholder="Ej. Dieta blanda por 3 días, uso de collar isabelino permanente, mantener hidratación..."
                  value={formData.indicacionesGenerales}
                  onChange={(e) =>
                    handleChange("indicacionesGenerales", e.target.value)
                  }
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Columna derecha: Constantes vitales, Seguimiento y Guardado (4 cols) */}
        <div className="space-y-6 lg:col-span-4">
          <Card className="shadow-xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <HeartPulse className="size-4 text-teal-600 dark:text-teal-400" />
                Signos Vitales
              </CardTitle>
              <CardDescription>
                Constantes fisiológicas tomadas en consulta.
              </CardDescription>
            </CardHeader>

            <CardContent className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="peso" className="flex items-center gap-1 text-xs">
                  <Weight className="size-3.5 text-teal-600" />
                  Peso (kg) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="peso"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={formData.peso}
                  onChange={(e) => handleChange("peso", e.target.value)}
                  className="font-mono text-xs"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="temperatura"
                  className="flex items-center gap-1 text-xs"
                >
                  <Thermometer className="size-3.5 text-amber-600" />
                  Temp. (°C) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="temperatura"
                  type="number"
                  step="0.1"
                  placeholder="38.5"
                  value={formData.temperatura}
                  onChange={(e) => handleChange("temperatura", e.target.value)}
                  className="font-mono text-xs"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="frecuenciaCardiaca"
                  className="flex items-center gap-1 text-xs"
                >
                  <HeartPulse className="size-3.5 text-red-500" />
                  FC (lpm)
                </Label>
                <Input
                  id="frecuenciaCardiaca"
                  type="number"
                  placeholder="Ej. 95"
                  value={formData.frecuenciaCardiaca}
                  onChange={(e) =>
                    handleChange("frecuenciaCardiaca", e.target.value)
                  }
                  className="font-mono text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="frecuenciaRespiratoria"
                  className="flex items-center gap-1 text-xs"
                >
                  <Wind className="size-3.5 text-blue-500" />
                  FR (rpm)
                </Label>
                <Input
                  id="frecuenciaRespiratoria"
                  type="number"
                  placeholder="Ej. 24"
                  value={formData.frecuenciaRespiratoria}
                  onChange={(e) =>
                    handleChange("frecuenciaRespiratoria", e.target.value)
                  }
                  className="font-mono text-xs"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <Calendar className="size-4 text-teal-600 dark:text-teal-400" />
                Seguimiento
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-2">
              <Label htmlFor="proximoControl">Fecha sugerida de control</Label>
              <Input
                id="proximoControl"
                type="date"
                value={formData.proximoControl}
                onChange={(e) =>
                  handleChange("proximoControl", e.target.value)
                }
                className="font-mono text-xs"
              />
              <p className="text-[11px] text-muted-foreground">
                Opcional. Útil para programar retiros de puntos o refuerzos de
                vacuna.
              </p>
            </CardContent>
          </Card>

          {/* Tarjeta de guardado */}
          <Card className="border-teal-500/20 bg-teal-500/[0.03] shadow-xs">
            <CardContent className="space-y-3 pt-6">
              <p className="text-xs text-muted-foreground">
                Al guardar, el peso registrado actualizará automáticamente el
                expediente del paciente y se generará el código{" "}
                <span className="font-mono font-semibold text-foreground">
                  HC-2026-XXXX
                </span>
                .
              </p>

              <div className="flex flex-col gap-2 pt-2">
                <Button
                  type="submit"
                  disabled={guardando}
                  className="w-full gap-2 bg-teal-600 text-white hover:bg-teal-700"
                >
                  <Save className="size-4" />
                  {guardando ? "Guardando consulta..." : "Guardar consulta"}
                </Button>

                <Link
                  href="/historial"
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

export default function NuevaConsultaPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Nueva Consulta Clínica"
        description="Registra signos vitales, diagnóstico médico y prescripción del paciente."
      >
        <Link
          href="/historial"
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <ArrowLeft className="size-4" />
          Volver al historial
        </Link>
      </PageHeader>

      <Suspense
        fallback={
          <div className="text-sm text-muted-foreground">
            Cargando ficha clínica...
          </div>
        }
      >
        <NuevaConsultaForm />
      </Suspense>
    </div>
  );
}