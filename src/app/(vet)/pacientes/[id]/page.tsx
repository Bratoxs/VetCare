import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Pencil,
  FileText,
  Calendar,
  PawPrint,
  User,
  Phone,
  Mail,
  MapPin,
  Weight,
  Thermometer,
  AlertTriangle,
  Syringe,
  Stethoscope,
  Pill,
  Tag,
  ShieldCheck,
  Clock,
} from "lucide-react";
import {
  PageHeader,
  Badge,
  ButtonVariants,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger
} from "@/components";

import { cn } from "@/lib/utils";

// Datos de prueba para visualizar el expediente clínico
const pacientesDetalleMock = [
  {
    id: "1",
    codigo: "PAC-001",
    nombre: "Max",
    especie: "Perro",
    raza: "Golden Retriever",
    sexo: "Macho",
    esterilizado: "Sí",
    fechaNacimiento: "14 May 2023",
    edad: "3 años, 6 meses",
    pesoActual: "28.5 kg",
    color: "Dorado claro",
    microchip: "981020039485712",
    estado: "Activo",
    alergias: "Sensibilidad cutánea a picadura de pulga; evitar sulfamidas.",
    observaciones:
      "Paciente muy dócil en consulta. Dieta balanceada adulto razas grandes.",
    propietario: {
      id: "1",
      nombre: "Carlos Mendoza",
      identificacion: "1718492031",
      telefono: "099 123 4567",
      email: "carlos.mendoza@email.com",
      direccion: "Av. Interoceánica y Oswaldo Guayasamín",
    },
    consultas: [
      {
        id: "hc-1",
        codigo: "HC-2026-0148",
        fecha: "06 Dic 2026",
        tipo: "Vacunación",
        veterinario: "Dr. Marco Bravo",
        peso: "28.5 kg",
        temperatura: "38.4 °C",
        motivo: "Refuerzo anual de vacuna Séxtuple",
        diagnostico: "Paciente clínicamente sano. Apto para inmunización.",
        tratamiento: "Vacuna Séxtuple Canina (Lote #VX-892) vía subcutánea.",
      },
      {
        id: "hc-2",
        codigo: "HC-2026-0092",
        fecha: "18 Ago 2026",
        tipo: "Consulta General",
        veterinario: "Dra. Camila Ortiz",
        peso: "27.9 kg",
        temperatura: "38.6 °C",
        motivo: "Otitis externa leve en oído derecho",
        diagnostico: "Otitis externa ceruminosa bilateral leve.",
        tratamiento:
          "Limpieza ótica con Epi-Otic + Otomax gotas cada 12h por 7 días.",
      },
    ],
    vacunas: [
      {
        id: "v-1",
        nombre: "Séxtuple Canina (DHPPi + L)",
        fechaAplicacion: "06 Dic 2026",
        lote: "VX-892",
        proximoRefuerzo: "06 Dic 2027",
        estado: "Vigente",
      },
      {
        id: "v-2",
        nombre: "Antirrábica",
        fechaAplicacion: "10 Jun 2026",
        lote: "RB-410",
        proximoRefuerzo: "10 Jun 2027",
        estado: "Vigente",
      },
      {
        id: "v-3",
        nombre: "Desparasitación Interna (Drontal Plus)",
        fechaAplicacion: "06 Sep 2026",
        lote: "DP-118",
        proximoRefuerzo: "06 Dic 2026",
        estado: "Pendiente refuerzo",
      },
    ],
    citas: [
      {
        id: "c-1",
        fecha: "20 Dic 2026",
        hora: "10:00",
        motivo: "Control de peso y desparasitación trimestral",
        veterinario: "Dr. Marco Bravo",
        estado: "Programada",
      },
    ],
  },
  {
    id: "2",
    codigo: "PAC-002",
    nombre: "Luna",
    especie: "Gato",
    raza: "Siamés",
    sexo: "Hembra",
    esterilizado: "Sí",
    fechaNacimiento: "20 Oct 2024",
    edad: "2 años, 1 mes",
    pesoActual: "4.2 kg",
    color: "Seal Point",
    microchip: "No registrado",
    estado: "En tratamiento",
    alergias: "Ninguna conocida.",
    observaciones: "Nerviosa en sala de espera con perros; pasar directo a consultorio felino.",
    propietario: {
      id: "2",
      nombre: "Ana Lucía Torres",
      identificacion: "1722904815",
      telefono: "098 765 4321",
      email: "analucia.torres@email.com",
      direccion: "Sector La Primavera, Calle B",
    },
    consultas: [
      {
        id: "hc-3",
        codigo: "HC-2026-0147",
        fecha: "05 Dic 2026",
        tipo: "Control",
        veterinario: "Dr. Marco Bravo",
        peso: "4.2 kg",
        temperatura: "38.6 °C",
        motivo: "Revisión de sutura post-ovariohisterectomía",
        diagnostico: "Cicatrización limpia sin signos de inflamación.",
        tratamiento: "Limpieza con clorhexidina tópica y retiro de puntos.",
      },
    ],
    vacunas: [
      {
        id: "v-4",
        nombre: "Triple Felina",
        fechaAplicacion: "15 Ene 2026",
        lote: "TF-310",
        proximoRefuerzo: "15 Ene 2027",
        estado: "Vigente",
      },
    ],
    citas: [],
  },
];

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PacienteDetallePage({ params }: PageProps) {
  const { id } = await params;

  const paciente =
    pacientesDetalleMock.find((p) => p.id === id) ??
    (id === "3" || id === "4" || id === "5" ? pacientesDetalleMock[0] : null);

  if (!paciente) {
    notFound();
  }

  return (
    <div className="space-y-6">
      {/* Cabecera con acciones clínicas directas */}
      <PageHeader
        title={`${paciente.nombre} · ${paciente.codigo}`}
        description={`${paciente.especie} · ${paciente.raza} · ${paciente.edad}`}
      >
        <Link
          href="/pacientes"
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <ArrowLeft className="size-4" />
          Volver
        </Link>

        <Link
          href={`/pacientes/${paciente.id}/editar`}
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <Pencil className="size-4" />
          Editar
        </Link>

        <Link
          href={`/citas/nueva?paciente=${paciente.id}`}
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <Calendar className="size-4" />
          Agendar cita
        </Link>

        <Link
          href={`/historial/nuevo?paciente=${paciente.id}`}
          className={cn(
            ButtonVariants({ variant: "default" }),
            "gap-2 bg-teal-600 text-white hover:bg-teal-700"
          )}
        >
          <FileText className="size-4" />
          Nueva consulta
        </Link>
      </PageHeader>

      {/* Alerta destacada de alergias (solo se muestra si tiene alergias relevantes) */}
      {paciente.alergias && paciente.alergias !== "Ninguna conocida." && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-amber-900 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="text-xs sm:text-sm">
            <span className="font-heading font-bold">Alerta médica / Alergias: </span>
            <span>{paciente.alergias}</span>
          </div>
        </div>
      )}

      {/* Grid principal: Ficha resumen izquierda (4 cols) + Expediente con pestañas derecha (8 cols) */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Columna izquierda: Datos biométricos y Propietario */}
        <div className="space-y-6 lg:col-span-4">
          {/* Tarjeta Perfil del Paciente */}
          <Card className="shadow-xs">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
                    <PawPrint className="size-5" />
                  </div>
                  <div>
                    <CardTitle className="font-heading text-lg">
                      {paciente.nombre}
                    </CardTitle>
                    <CardDescription>{paciente.raza}</CardDescription>
                  </div>
                </div>
                <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                  {paciente.estado}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3 rounded-lg bg-muted/40 p-3">
                <div>
                  <span className="text-muted-foreground">Peso actual</span>
                  <p className="mt-0.5 flex items-center gap-1 font-mono text-sm font-bold">
                    <Weight className="size-3.5 text-teal-600 dark:text-teal-400" />
                    {paciente.pesoActual}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Sexo / Esteril.</span>
                  <p className="mt-0.5 text-sm font-semibold">
                    {paciente.sexo} · {paciente.esterilizado}
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <div className="flex justify-between border-b pb-1.5">
                  <span className="text-muted-foreground">Nacimiento:</span>
                  <span className="font-mono font-medium">
                    {paciente.fechaNacimiento}
                  </span>
                </div>
                <div className="flex justify-between border-b pb-1.5">
                  <span className="text-muted-foreground">Color / Pelaje:</span>
                  <span className="font-medium">{paciente.color}</span>
                </div>
                <div className="flex justify-between border-b pb-1.5">
                  <span className="text-muted-foreground">Microchip:</span>
                  <span className="flex items-center gap-1 font-mono font-medium">
                    <Tag className="size-3 text-muted-foreground" />
                    {paciente.microchip}
                  </span>
                </div>
              </div>

              {paciente.observaciones && (
                <div className="rounded-lg border bg-muted/20 p-2.5 text-xs text-muted-foreground">
                  <p className="mb-1 font-semibold text-foreground">
                    Notas clínicas:
                  </p>
                  <p>{paciente.observaciones}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tarjeta Propietario */}
          <Card className="shadow-xs">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <User className="size-4 text-teal-600 dark:text-teal-400" />
                Propietario Responsable
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-2.5 text-xs">
              <div>
                <Link
                  href={`/propietarios/${paciente.propietario.id}`}
                  className="font-heading text-sm font-bold hover:text-teal-600 hover:underline dark:hover:text-teal-400"
                >
                  {paciente.propietario.nombre}
                </Link>
                <p className="font-mono text-muted-foreground">
                  CI/Ruc: {paciente.propietario.identificacion}
                </p>
              </div>

              <div className="space-y-1.5 pt-1 text-muted-foreground">
                <p className="flex items-center gap-2 font-mono text-foreground">
                  <Phone className="size-3.5 text-teal-600 dark:text-teal-400" />
                  {paciente.propietario.telefono}
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="size-3.5 text-muted-foreground" />
                  {paciente.propietario.email}
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                  <span>{paciente.propietario.direccion}</span>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Columna derecha: Pestañas de Expediente Médico */}
        <div className="lg:col-span-8">
          <Tabs defaultValue="consultas" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="consultas" className="gap-1.5 text-xs sm:text-sm">
                <Stethoscope className="size-4" />
                Consultas ({paciente.consultas.length})
              </TabsTrigger>
              <TabsTrigger value="vacunas" className="gap-1.5 text-xs sm:text-sm">
                <Syringe className="size-4" />
                Vacunas ({paciente.vacunas.length})
              </TabsTrigger>
              <TabsTrigger value="citas" className="gap-1.5 text-xs sm:text-sm">
                <Calendar className="size-4" />
                Citas ({paciente.citas.length})
              </TabsTrigger>
            </TabsList>

            {/* Pestaña 1: Historial de Consultas */}
            <TabsContent value="consultas" className="space-y-4">
              {paciente.consultas.map((consulta) => (
                <Card key={consulta.id} className="shadow-xs">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-muted px-2 py-0.5 font-mono text-xs font-semibold">
                          {consulta.codigo}
                        </span>
                        <Badge variant="secondary">{consulta.tipo}</Badge>
                        <span className="font-mono text-xs text-muted-foreground">
                          {consulta.fecha}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className="flex items-center gap-1 rounded border px-2 py-0.5">
                          <Weight className="size-3 text-teal-600" />
                          {consulta.peso}
                        </span>
                        <span className="flex items-center gap-1 rounded border px-2 py-0.5">
                          <Thermometer className="size-3 text-amber-600" />
                          {consulta.temperatura}
                        </span>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-2 text-xs">
                    <p>
                      <span className="font-semibold text-muted-foreground">
                        Motivo:{" "}
                      </span>
                      {consulta.motivo}
                    </p>
                    <p>
                      <span className="font-semibold text-muted-foreground">
                        Diagnóstico:{" "}
                      </span>
                      <span className="font-medium">{consulta.diagnostico}</span>
                    </p>
                    <div className="flex items-start gap-1.5 rounded-lg bg-muted/40 p-2.5">
                      <Pill className="mt-0.5 size-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                      <div>
                        <span className="font-semibold">Tratamiento: </span>
                        <span>{consulta.tratamiento}</span>
                      </div>
                    </div>
                    <p className="pt-1 text-right text-[11px] text-muted-foreground">
                      Atendido por: <span className="font-medium">{consulta.veterinario}</span>
                    </p>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Pestaña 2: Carnet de Vacunación y Desparasitación */}
            <TabsContent value="vacunas" className="space-y-3">
              {paciente.vacunas.map((vac) => (
                <Card key={vac.id} className="shadow-xs">
                  <CardContent className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="size-4 text-teal-600 dark:text-teal-400" />
                        <span className="font-semibold text-sm">{vac.nombre}</span>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
                        <span>Aplicada: {vac.fechaAplicacion}</span>
                        <span>Lote: {vac.lote}</span>
                        <span className="text-foreground">
                          Próximo refuerzo: {vac.proximoRefuerzo}
                        </span>
                      </div>
                    </div>

                    {vac.estado === "Vigente" ? (
                      <Badge className="w-fit bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                        Vigente
                      </Badge>
                    ) : (
                      <Badge className="w-fit bg-amber-500/15 text-amber-700 dark:text-amber-300">
                        Pendiente refuerzo
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Pestaña 3: Próximas Citas */}
            <TabsContent value="citas" className="space-y-3">
              {paciente.citas.length === 0 ? (
                <Card className="shadow-xs">
                  <CardContent className="flex flex-col items-center justify-center py-10 text-center">
                    <Calendar className="mb-2 size-7 text-muted-foreground/60" />
                    <p className="font-heading text-sm font-semibold">
                      Sin citas futuras programadas
                    </p>
                    <Link
                      href={`/citas/nueva?paciente=${paciente.id}`}
                      className={cn(
                        ButtonVariants({ variant: "outline", size: "sm" }),
                        "mt-3 gap-1.5 text-xs"
                      )}
                    >
                      Agendar próximo control
                    </Link>
                  </CardContent>
                </Card>
              ) : (
                paciente.citas.map((cita) => (
                  <Card key={cita.id} className="shadow-xs">
                    <CardContent className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 font-mono text-xs font-semibold">
                          <Clock className="size-3.5 text-teal-600" />
                          <span>
                            {cita.fecha} · {cita.hora}
                          </span>
                          <Badge variant="secondary">{cita.estado}</Badge>
                        </div>
                        <p className="text-sm font-medium">{cita.motivo}</p>
                        <p className="text-xs text-muted-foreground">
                          Doctor asignado: {cita.veterinario}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}