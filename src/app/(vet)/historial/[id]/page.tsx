"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Printer,
  PawPrint,
  User,
  Phone,
  Stethoscope,
  Weight,
  Thermometer,
  HeartPulse,
  Wind,
  Pill,
  Calendar,
  FileText,
  Receipt,
  CheckCircle2,
} from "lucide-react";
import {
  PageHeader,
  Badge,
  Button,
  ButtonVariants,
  Card,
  CardContent,
  CardDescription,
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

const consultasDetalleMock = [
  {
    id: "1",
    codigo: "HC-2026-0148",
    fecha: "06 Dic 2026",
    hora: "09:15",
    tipo: "Vacunación",
    veterinario: "Dr. Marco Bravo",
    registroProfesional: "Reg. SENESCYT 1005-14",
    paciente: {
      id: "1",
      codigo: "PAC-001",
      nombre: "Max",
      especie: "Perro",
      raza: "Golden Retriever",
      sexo: "Macho",
      edad: "3 años, 6 meses",
    },
    propietario: {
      id: "1",
      nombre: "Carlos Mendoza",
      identificacion: "1718492031",
      telefono: "099 123 4567",
    },
    signosVitales: {
      peso: "28.5 kg",
      temperatura: "38.4 °C",
      frecuenciaCardiaca: "92 lpm",
      frecuenciaRespiratoria: "22 rpm",
    },
    motivo: "Refuerzo anual de vacuna Séxtuple Canina",
    anamnesis:
      "Propietario reporta buen apetito, actividad normal, sin vómitos ni diarrea en los últimos días. Desparasitación interna realizada hace 3 meses.",
    examenFisico:
      "Mucosas rosadas y húmedas, tiempo de llenado capilar menor a 2 segundos, ganglios linfáticos palpables normales, auscultación cardiopulmonar sin alteraciones.",
    diagnostico: "Paciente clínicamente sano. Apto para inmunización anual.",
    receta: [
      {
        id: "r1",
        medicamento: "Vacuna Séxtuple Canina (DHPPi + L · Lote #VX-892)",
        dosis: "1 ml (1 dosis)",
        frecuencia: "Dosis única",
        duracion: "Aplicación subcutánea en consulta",
      },
    ],
    indicacionesGenerales:
      "Evitar baños y ejercicio intenso durante las próximas 48 horas. Observar posible sensibilidad leve en la zona de aplicación.",
    proximoControl: "06 Dic 2027",
  },
  {
    id: "3",
    codigo: "HC-2026-0146",
    fecha: "04 Dic 2026",
    hora: "11:10",
    tipo: "Consulta General",
    veterinario: "Dra. Camila Ortiz",
    registroProfesional: "Reg. SENESCYT 1008-19",
    paciente: {
      id: "3",
      codigo: "PAC-003",
      nombre: "Rocky",
      especie: "Perro",
      raza: "Bulldog Francés",
      sexo: "Macho",
      edad: "4 años",
    },
    propietario: {
      id: "3",
      nombre: "Javier Paredes",
      identificacion: "0918374650",
      telefono: "099 888 7766",
    },
    signosVitales: {
      peso: "13.0 kg",
      temperatura: "38.7 °C",
      frecuenciaCardiaca: "104 lpm",
      frecuenciaRespiratoria: "28 rpm",
    },
    motivo: "Prurito intenso y eritema en pliegues faciales y espacios interdigitales",
    anamnesis:
      "Inició rascado frecuente hace 5 días tras cambio reciente de alimento balanceado. Sin presencia visible de ectoparásitos.",
    examenFisico:
      "Eritema moderado en pliegues nasales, axilas y zona interdigital anterior. Alopecia focal leve por rascado. Conductos auditivos limpios.",
    diagnostico:
      "Dermatitis alérgica atópica con pioderma superficial secundaria leve.",
    receta: [
      {
        id: "r2",
        medicamento: "Apoquel 5.4 mg (Oclacitinib)",
        dosis: "1 tableta",
        frecuencia: "Cada 12 horas",
        duracion: "Por 14 días",
      },
      {
        id: "r3",
        medicamento: "Shampoo Clorhexidina 2% + Miconazol",
        dosis: "Uso tópico",
        frecuencia: "2 veces por semana",
        duracion: "Por 3 semanas (dejar actuar 10 min)",
      },
    ],
    indicacionesGenerales:
      "Retornar a la dieta hipoalergénica anterior. Mantener secos los pliegues faciales diariamente.",
    proximoControl: "18 Dic 2026",
  },
];

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ConsultaDetallePage({ params }: PageProps) {
  const { id } = use(params);

  const consulta =
    consultasDetalleMock.find((c) => c.id === id) ??
    (id === "2" || id === "4" || id === "5"
      ? consultasDetalleMock[1]
      : null);

  if (!consulta) {
    notFound();
  }

  return (
    <div className="space-y-6">
      {/* Cabecera con acciones rápidas */}
      <PageHeader
        title={`Ficha Clínica · ${consulta.codigo}`}
        description={`Atención realizada el ${consulta.fecha} a las ${consulta.hora} por ${consulta.veterinario}`}
      >
        <Link
          href="/historial"
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <ArrowLeft className="size-4" />
          Volver
        </Link>

        <Link
          href={`/facturacion/nueva?paciente=${consulta.paciente.id}`}
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <Receipt className="size-4" />
          Facturar consulta
        </Link>

        <Button
          type="button"
          onClick={() => window.print()}
          className="gap-2 bg-teal-600 text-white hover:bg-teal-700"
        >
          <Printer className="size-4" />
          Imprimir receta
        </Button>
      </PageHeader>

      {/* Grid principal: Evaluación y Receta (8 cols) + Contexto del Paciente (4 cols) */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Columna izquierda: Datos médicos y Prescripción (8 cols) */}
        <div className="space-y-6 lg:col-span-8">
          {/* Tarjeta 1: Signos Vitales */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Card className="shadow-xs">
              <CardContent className="p-3.5">
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Weight className="size-3.5 text-teal-600 dark:text-teal-400" />
                  Peso
                </span>
                <p className="mt-1 font-mono text-lg font-bold">
                  {consulta.signosVitales.peso}
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-xs">
              <CardContent className="p-3.5">
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Thermometer className="size-3.5 text-amber-600 dark:text-amber-400" />
                  Temperatura
                </span>
                <p className="mt-1 font-mono text-lg font-bold">
                  {consulta.signosVitales.temperatura}
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-xs">
              <CardContent className="p-3.5">
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <HeartPulse className="size-3.5 text-red-500" />
                  Frec. Cardíaca
                </span>
                <p className="mt-1 font-mono text-lg font-bold">
                  {consulta.signosVitales.frecuenciaCardiaca}
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-xs">
              <CardContent className="p-3.5">
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Wind className="size-3.5 text-blue-500" />
                  Frec. Resp.
                </span>
                <p className="mt-1 font-mono text-lg font-bold">
                  {consulta.signosVitales.frecuenciaRespiratoria}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Tarjeta 2: Evaluación Clínica y Diagnóstico */}
          <Card className="shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle className="flex items-center gap-2 font-heading text-base">
                  <Stethoscope className="size-4 text-teal-600 dark:text-teal-400" />
                  Evaluación Clínica
                </CardTitle>
                <CardDescription>
                  Detalle de anamnesis, exploración física y conclusión médica
                </CardDescription>
              </div>
              <Badge className="bg-teal-500/15 text-teal-700 dark:text-teal-300">
                {consulta.tipo}
              </Badge>
            </CardHeader>

            <CardContent className="space-y-4 text-xs sm:text-sm">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Motivo de consulta
                </p>
                <p className="font-medium text-foreground">{consulta.motivo}</p>
              </div>

              <div className="grid gap-4 border-t pt-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Anamnesis
                  </p>
                  <p className="leading-relaxed text-foreground/90">
                    {consulta.anamnesis}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Exploración física
                  </p>
                  <p className="leading-relaxed text-foreground/90">
                    {consulta.examenFisico}
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-teal-500/30 bg-teal-500/[0.05] p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                  <CheckCircle2 className="size-3.5" />
                  Diagnóstico definitivo
                </p>
                <p className="mt-1 font-heading text-sm font-bold text-foreground">
                  {consulta.diagnostico}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Tarjeta 3: Receta Médica e Indicaciones */}
          <Card className="shadow-xs">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <Pill className="size-4 text-teal-600 dark:text-teal-400" />
                Prescripción e Indicaciones
              </CardTitle>
              <CardDescription>
                Tratamiento farmacológico y pautas para el propietario
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="overflow-x-auto rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/40">
                      <TableHead>Fármaco / Producto</TableHead>
                      <TableHead>Dosis</TableHead>
                      <TableHead>Frecuencia</TableHead>
                      <TableHead>Duración</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {consulta.receta.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="text-xs font-semibold">
                          {item.medicamento}
                        </TableCell>
                        <TableCell className="font-mono text-xs">
                          {item.dosis}
                        </TableCell>
                        <TableCell className="text-xs">
                          {item.frecuencia}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {item.duracion}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {consulta.indicacionesGenerales && (
                <div className="rounded-lg bg-muted/40 p-3 text-xs">
                  <p className="flex items-center gap-1.5 font-semibold text-foreground">
                    <FileText className="size-3.5 text-teal-600 dark:text-teal-400" />
                    Cuidados generales en casa:
                  </p>
                  <p className="mt-1 leading-relaxed text-muted-foreground">
                    {consulta.indicacionesGenerales}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Columna derecha: Paciente, Propietario y Médico (4 cols) */}
        <div className="space-y-6 lg:col-span-4">
          {/* Ficha Paciente */}
          <Card className="shadow-xs">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <PawPrint className="size-4 text-teal-600 dark:text-teal-400" />
                Paciente Atendido
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <Link
                  href={`/pacientes/${consulta.paciente.id}`}
                  className="font-heading text-base font-bold hover:text-teal-600 hover:underline dark:hover:text-teal-400"
                >
                  {consulta.paciente.nombre}
                </Link>
                <span className="rounded bg-muted px-2 py-0.5 font-mono text-[11px] font-semibold">
                  {consulta.paciente.codigo}
                </span>
              </div>

              <p className="text-muted-foreground">
                {consulta.paciente.especie} · {consulta.paciente.raza}
              </p>

              <div className="flex justify-between border-t pt-2">
                <span className="text-muted-foreground">Sexo / Edad:</span>
                <span className="font-medium">
                  {consulta.paciente.sexo} · {consulta.paciente.edad}
                </span>
              </div>

              <div className="pt-2">
                <Link
                  href={`/pacientes/${consulta.paciente.id}`}
                  className={cn(
                    ButtonVariants({ variant: "outline", size: "sm" }),
                    "w-full justify-center text-xs"
                  )}
                >
                  Ver expediente completo
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Ficha Propietario */}
          <Card className="shadow-xs">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <User className="size-4 text-teal-600 dark:text-teal-400" />
                Propietario
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-2 text-xs">
              <Link
                href={`/propietarios/${consulta.propietario.id}`}
                className="font-heading text-sm font-bold hover:text-teal-600 hover:underline dark:hover:text-teal-400"
              >
                {consulta.propietario.nombre}
              </Link>
              <p className="font-mono text-muted-foreground">
                CI/Ruc: {consulta.propietario.identificacion}
              </p>
              <p className="flex items-center gap-1.5 pt-1 font-mono text-foreground">
                <Phone className="size-3.5 text-teal-600 dark:text-teal-400" />
                {consulta.propietario.telefono}
              </p>
            </CardContent>
          </Card>

          {/* Profesional y Próximo Control */}
          <Card className="shadow-xs">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <Calendar className="size-4 text-teal-600 dark:text-teal-400" />
                Firma y Seguimiento
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-3 text-xs">
              <div>
                <span className="text-muted-foreground">Médico veterinario:</span>
                <p className="mt-0.5 font-semibold">{consulta.veterinario}</p>
                <p className="font-mono text-[11px] text-muted-foreground">
                  {consulta.registroProfesional}
                </p>
              </div>

              {consulta.proximoControl && (
                <div className="rounded-lg border bg-muted/40 p-2.5">
                  <span className="text-muted-foreground">
                    Próximo control programado:
                  </span>
                  <p className="mt-0.5 font-mono text-sm font-bold text-teal-700 dark:text-teal-400">
                    {consulta.proximoControl}
                  </p>
                  <Link
                    href={`/citas/nueva?paciente=${consulta.paciente.id}`}
                    className={cn(
                      ButtonVariants({ variant: "outline", size: "sm" }),
                      "mt-2 h-7 w-full justify-center text-[11px]"
                    )}
                  >
                    Agendar este control en agenda
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}