"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Save,
  PawPrint,
  User,
  Scale,
  HeartPulse,
  Calendar,
  Tag,
  AlertCircle,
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

// Propietarios de ejemplo para el selector
const propietariosDisponibles = [
  { id: "1", nombre: "Carlos Mendoza", identificacion: "1718492031" },
  { id: "2", nombre: "Ana Lucía Torres", identificacion: "1722904815" },
  { id: "3", nombre: "Javier Paredes", identificacion: "0918374650" },
  { id: "4", nombre: "Sofía Zambrano", identificacion: "1715092834" },
  { id: "5", nombre: "Valeria Cedeño", identificacion: "1309485712" },
];

function NuevoPacienteForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const propietarioQuery = searchParams.get("propietario") ?? "";

  const [guardando, setGuardando] = useState(false);
  const [formData, setFormData] = useState({
    propietarioId: propietarioQuery,
    nombre: "",
    especie: "Perro",
    raza: "",
    sexo: "Macho",
    esterilizado: "No",
    fechaNacimiento: "",
    peso: "",
    color: "",
    microchip: "",
    alergias: "",
    observaciones: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGuardando(true);

    // Simulación de guardado hasta conectar Server Action / Prisma
    setTimeout(() => {
      console.log("Paciente registrado:", formData);
      setGuardando(false);
      router.push("/pacientes");
    }, 500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Columna izquierda: Datos principales y clínicos (8 cols) */}
        <div className="space-y-6 lg:col-span-8">
          {/* Tarjeta 1: Propietario responsable */}
          <Card className="shadow-xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <User className="size-4 text-teal-600 dark:text-teal-400" />
                Propietario Responsable
              </CardTitle>
              <CardDescription>
                Asocia la mascota a un cliente registrado o crea uno nuevo.
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex-1 space-y-2">
                <Label htmlFor="propietario">
                  Seleccionar propietario <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.propietarioId}
                  onValueChange={(val) => handleChange("propietarioId", val ?? "")}
                  required
                >
                  <SelectTrigger id="propietario">
                    <SelectValue placeholder="Busca o elige un propietario..." />
                  </SelectTrigger>
                  <SelectContent>
                    {propietariosDisponibles.map((prop) => (
                      <SelectItem key={prop.id} value={prop.id}>
                        {prop.nombre} — CI: {prop.identificacion}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Link
                href="/propietarios/nuevo"
                className={cn(
                  ButtonVariants({ variant: "outline" }),
                  "gap-1.5 shrink-0"
                )}
              >
                <Plus className="size-4" />
                Crear propietario
              </Link>
            </CardContent>
          </Card>

          {/* Tarjeta 2: Identificación de la mascota */}
          <Card className="shadow-xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <PawPrint className="size-4 text-teal-600 dark:text-teal-400" />
                Datos Generales del Paciente
              </CardTitle>
              <CardDescription>
                Información básica de identificación y características físicas.
              </CardDescription>
            </CardHeader>

            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="nombre">
                  Nombre de la mascota <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nombre"
                  placeholder="Ej. Max, Luna, Rocky..."
                  value={formData.nombre}
                  onChange={(e) => handleChange("nombre", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="especie">
                  Especie <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.especie}
                  onValueChange={(val) => handleChange("especie", val ?? "Perro")}
                >
                  <SelectTrigger id="especie">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Perro">Perro (Canino)</SelectItem>
                    <SelectItem value="Gato">Gato (Felino)</SelectItem>
                    <SelectItem value="Otro">Otro (Exótico / Ave / Roedor)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="raza">
                  Raza <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="raza"
                  placeholder="Ej. Golden Retriever, Mestizo, Siamés..."
                  value={formData.raza}
                  onChange={(e) => handleChange("raza", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="color">Color / Pelaje</Label>
                <Input
                  id="color"
                  placeholder="Ej. Dorado, Blanco con manchas..."
                  value={formData.color}
                  onChange={(e) => handleChange("color", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sexo">Sexo</Label>
                <Select
                  value={formData.sexo}
                  onValueChange={(val) => handleChange("sexo", val ?? "Macho")}
                >
                  <SelectTrigger id="sexo">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Macho">Macho</SelectItem>
                    <SelectItem value="Hembra">Hembra</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="esterilizado">¿Esterilizado / Castrado?</Label>
                <Select
                  value={formData.esterilizado}
                  onValueChange={(val) =>
                    handleChange("esterilizado", val ?? "No")
                  }
                >
                  <SelectTrigger id="esterilizado">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="No">No</SelectItem>
                    <SelectItem value="Si">Sí</SelectItem>
                    <SelectItem value="Desconocido">Desconocido</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Tarjeta 3: Antecedentes y alergias */}
          <Card className="shadow-xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <HeartPulse className="size-4 text-teal-600 dark:text-teal-400" />
                Antecedentes Clínicos y Alertas
              </CardTitle>
              <CardDescription>
                Alergias a medicamentos, condiciones crónicas o comportamiento.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label
                  htmlFor="alergias"
                  className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400"
                >
                  <AlertCircle className="size-3.5" />
                  Alergias conocidas (se destacarán en la ficha)
                </Label>
                <Input
                  id="alergias"
                  placeholder="Ej. Penicilina, picadura de pulga, ninguna conocida..."
                  value={formData.alergias}
                  onChange={(e) => handleChange("alergias", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="observaciones">
                  Observaciones generales / Dieta / Temperamento
                </Label>
                <Textarea
                  id="observaciones"
                  rows={3}
                  placeholder="Notas relevantes para recepción o consulta (ej. nervioso con otros perros, dieta renal...)"
                  value={formData.observaciones}
                  onChange={(e) => handleChange("observaciones", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Columna derecha: Biometría, identificación y resumen (4 cols) */}
        <div className="space-y-6 lg:col-span-4">
          <Card className="shadow-xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <Scale className="size-4 text-teal-600 dark:text-teal-400" />
                Biometría e Identificación
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fechaNacimiento" className="flex items-center gap-1.5">
                  <Calendar className="size-3.5 text-muted-foreground" />
                  Fecha de nacimiento (aprox.)
                </Label>
                <Input
                  id="fechaNacimiento"
                  type="date"
                  value={formData.fechaNacimiento}
                  onChange={(e) =>
                    handleChange("fechaNacimiento", e.target.value)
                  }
                  className="font-mono text-xs"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="peso">Peso inicial (kg)</Label>
                <div className="relative">
                  <Input
                    id="peso"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    value={formData.peso}
                    onChange={(e) => handleChange("peso", e.target.value)}
                    className="pr-10 font-mono"
                  />
                  <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 font-mono text-xs text-muted-foreground">
                    kg
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="microchip" className="flex items-center gap-1.5">
                  <Tag className="size-3.5 text-muted-foreground" />
                  N° Microchip / Chapita
                </Label>
                <Input
                  id="microchip"
                  placeholder="Ej. 981020039485712"
                  value={formData.microchip}
                  onChange={(e) => handleChange("microchip", e.target.value)}
                  className="font-mono text-xs"
                />
              </div>
            </CardContent>
          </Card>

          {/* Tarjeta de confirmación / acciones */}
          <Card className="border-teal-500/20 bg-teal-500/[0.03] shadow-xs">
            <CardContent className="space-y-3 pt-6">
              <p className="text-xs text-muted-foreground">
                Al guardar, se generará automáticamente un código clínico único (
                <span className="font-mono font-semibold text-foreground">
                  PAC-XXX
                </span>
                ) para iniciar consultas o agendar citas.
              </p>

              <div className="flex flex-col gap-2 pt-2">
                <Button
                  type="submit"
                  disabled={guardando}
                  className="w-full gap-2 bg-teal-600 text-white hover:bg-teal-700"
                >
                  <Save className="size-4" />
                  {guardando ? "Guardando paciente..." : "Guardar paciente"}
                </Button>

                <Link
                  href="/pacientes"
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

export default function NuevoPacientePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Registrar Nuevo Paciente"
        description="Completa la ficha clínica inicial de la mascota y asígnala a un propietario."
      >
        <Link
          href="/pacientes"
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <ArrowLeft className="size-4" />
          Volver a pacientes
        </Link>
      </PageHeader>

      <Suspense fallback={<div className="text-sm text-muted-foreground">Cargando formulario...</div>}>
        <NuevoPacienteForm />
      </Suspense>
    </div>
  );
}