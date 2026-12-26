import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Pencil,
  PawPrint,
  User,
  IdCard,
  Phone,
  Mail,
  MapPin,
  Receipt,
  Calendar,
  DollarSign,
  Plus,
  Dog,
  Cat,
  Eye,
  Clock,
  CheckCircle2,
  Weight,
  FileText,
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger
} from "@/components";

import { cn } from "@/lib/utils";

const propietariosDetalleMock = [
  {
    id: "1",
    codigo: "PROP-001",
    nombre: "Carlos Mendoza",
    tipoIdentificacion: "Cédula",
    identificacion: "1718492031",
    telefono: "099 123 4567",
    telefonoSecundario: "02 234 5678",
    email: "carlos.mendoza@email.com",
    ciudad: "Quito · Tumbaco",
    direccion: "Av. Interoceánica y Oswaldo Guayasamín, Conj. Los Pinos",
    fechaRegistro: "12 Ene 2025",
    saldoPendiente: 0,
    estado: "Activo",
    observaciones:
      "Cliente frecuente. Prefiere citas en horario matutino antes de las 10:30.",
    mascotas: [
      {
        id: "1",
        codigo: "PAC-001",
        nombre: "Max",
        especie: "Perro",
        raza: "Golden Retriever",
        sexo: "Macho",
        edad: "3 años, 6 meses",
        peso: "28.5 kg",
        estado: "Activo",
      },
      {
        id: "6",
        codigo: "PAC-006",
        nombre: "Bruno",
        especie: "Perro",
        raza: "Beagle",
        sexo: "Macho",
        edad: "2 años",
        peso: "14.8 kg",
        estado: "Activo",
      },
    ],
    facturas: [
      {
        id: "1",
        numero: "FAC-001-000482",
        fecha: "06 Dic 2026",
        paciente: "Max",
        concepto: "Consulta + Vacuna Séxtuple Canina",
        total: 46.0,
        estado: "Pagada",
      },
      {
        id: "7",
        numero: "FAC-001-000465",
        fecha: "02 Dic 2026",
        paciente: "Bruno",
        concepto: "Atención emergencia gastroenteritis + Fluidoterapia",
        total: 85.0,
        estado: "Pagada",
      },
    ],
    citas: [
      {
        id: "c-1",
        fecha: "20 Dic 2026",
        hora: "10:00",
        paciente: "Max",
        motivo: "Control de peso y desparasitación trimestral",
        veterinario: "Dr. Marco Bravo",
        estado: "Programada",
      },
    ],
  },
  {
    id: "2",
    codigo: "PROP-002",
    nombre: "Ana Lucía Torres",
    tipoIdentificacion: "Cédula",
    identificacion: "1722904815",
    telefono: "098 765 4321",
    telefonoSecundario: "",
    email: "analucia.torres@email.com",
    ciudad: "Quito · Cumbayá",
    direccion: "Sector La Primavera, Calle B, Casa 12",
    fechaRegistro: "03 Mar 2025",
    saldoPendiente: 35.5,
    estado: "Activo",
    observaciones: "Solicita envío de facturas electrónicas al correo registrado.",
    mascotas: [
      {
        id: "2",
        codigo: "PAC-002",
        nombre: "Luna",
        especie: "Gato",
        raza: "Siamés",
        sexo: "Hembra",
        edad: "2 años, 1 mes",
        peso: "4.2 kg",
        estado: "En tratamiento",
      },
    ],
    facturas: [
      {
        id: "2",
        numero: "FAC-001-000481",
        fecha: "06 Dic 2026",
        paciente: "Luna",
        concepto: "Control post-operatorio + Medicación",
        total: 35.5,
        estado: "Pendiente",
      },
    ],
    citas: [],
  },
];

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PropietarioDetallePage({ params }: PageProps) {
  const { id } = await params;

  const propietario =
    propietariosDetalleMock.find((p) => p.id === id) ??
    (id === "3" || id === "4" || id === "5"
      ? propietariosDetalleMock[0]
      : null);

  if (!propietario) {
    notFound();
  }

  return (
    <div className="space-y-6">
      {/* Cabecera con acciones rápidas */}
      <PageHeader
        title={`${propietario.nombre} · ${propietario.codigo}`}
        description={`${propietario.tipoIdentificacion}: ${propietario.identificacion} · Cliente desde ${propietario.fechaRegistro}`}
      >
        <Link
          href="/propietarios"
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <ArrowLeft className="size-4" />
          Volver
        </Link>

        <Link
          href={`/propietarios/${propietario.id}/editar`}
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <Pencil className="size-4" />
          Editar
        </Link>

        <Link
          href={`/facturacion/nueva?propietario=${propietario.id}`}
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <Receipt className="size-4" />
          Nueva factura
        </Link>

        <Link
          href={`/pacientes/nuevo?propietario=${propietario.id}`}
          className={cn(
            ButtonVariants({ variant: "default" }),
            "gap-2 bg-teal-600 text-white hover:bg-teal-700"
          )}
        >
          <Plus className="size-4" />
          Agregar mascota
        </Link>
      </PageHeader>

      {/* Grid principal: Datos del cliente (4 cols) + Mascotas, Facturas y Citas (8 cols) */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Columna izquierda: Perfil y Estado de Cuenta */}
        <div className="space-y-6 lg:col-span-4">
          <Card className="shadow-xs">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
                    <User className="size-5" />
                  </div>
                  <div>
                    <CardTitle className="font-heading text-lg">
                      {propietario.nombre}
                    </CardTitle>
                    <CardDescription>{propietario.ciudad}</CardDescription>
                  </div>
                </div>
                <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                  {propietario.estado}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4 text-xs">
              {/* Resumen financiero del cliente */}
              <div className="grid grid-cols-2 gap-3 rounded-lg bg-muted/40 p-3">
                <div>
                  <span className="text-muted-foreground">Mascotas</span>
                  <p className="mt-0.5 flex items-center gap-1.5 font-mono text-sm font-bold">
                    <PawPrint className="size-3.5 text-teal-600 dark:text-teal-400" />
                    {propietario.mascotas.length}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Saldo pendiente</span>
                  <p
                    className={cn(
                      "mt-0.5 flex items-center gap-1 font-mono text-sm font-bold",
                      propietario.saldoPendiente > 0
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-emerald-600 dark:text-emerald-400"
                    )}
                  >
                    <DollarSign className="size-3.5" />
                    {propietario.saldoPendiente.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Datos de contacto */}
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between border-b pb-1.5">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <IdCard className="size-3.5" />
                    {propietario.tipoIdentificacion}:
                  </span>
                  <span className="font-mono font-semibold">
                    {propietario.identificacion}
                  </span>
                </div>

                <div className="flex items-center justify-between border-b pb-1.5">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Phone className="size-3.5" />
                    Teléfono:
                  </span>
                  <span className="font-mono font-semibold">
                    {propietario.telefono}
                  </span>
                </div>

                {propietario.telefonoSecundario && (
                  <div className="flex items-center justify-between border-b pb-1.5">
                    <span className="text-muted-foreground">Alternativo:</span>
                    <span className="font-mono">
                      {propietario.telefonoSecundario}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between border-b pb-1.5">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Mail className="size-3.5" />
                    Correo:
                  </span>
                  <span className="truncate font-medium">
                    {propietario.email}
                  </span>
                </div>

                <div className="space-y-1 pt-0.5">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="size-3.5" />
                    Dirección:
                  </span>
                  <p className="font-medium text-foreground">
                    {propietario.direccion}
                  </p>
                </div>
              </div>

              {propietario.observaciones && (
                <div className="rounded-lg border bg-muted/20 p-2.5 text-xs text-muted-foreground">
                  <p className="mb-1 font-semibold text-foreground">
                    Notas administrativas:
                  </p>
                  <p>{propietario.observaciones}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Columna derecha: Pestañas de Mascotas, Facturación y Citas */}
        <div className="lg:col-span-8">
          <Tabs defaultValue="mascotas" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="mascotas" className="gap-1.5 text-xs sm:text-sm">
                <PawPrint className="size-4" />
                Mascotas ({propietario.mascotas.length})
              </TabsTrigger>
              <TabsTrigger value="facturas" className="gap-1.5 text-xs sm:text-sm">
                <Receipt className="size-4" />
                Facturas ({propietario.facturas.length})
              </TabsTrigger>
              <TabsTrigger value="citas" className="gap-1.5 text-xs sm:text-sm">
                <Calendar className="size-4" />
                Citas ({propietario.citas.length})
              </TabsTrigger>
            </TabsList>

            {/* Pestaña 1: Mascotas del propietario */}
            <TabsContent value="mascotas" className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                {propietario.mascotas.map((mascota) => (
                  <Card key={mascota.id} className="shadow-xs">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div className="flex size-9 items-center justify-center rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400">
                            {mascota.especie === "Gato" ? (
                              <Cat className="size-5" />
                            ) : (
                              <Dog className="size-5" />
                            )}
                          </div>
                          <div>
                            <Link
                              href={`/pacientes/${mascota.id}`}
                              className="font-heading text-base font-bold hover:text-teal-600 hover:underline dark:hover:text-teal-400"
                            >
                              {mascota.nombre}
                            </Link>
                            <p className="font-mono text-[11px] text-muted-foreground">
                              {mascota.codigo} · {mascota.raza}
                            </p>
                          </div>
                        </div>
                        <Badge variant="secondary" className="text-[11px]">
                          {mascota.estado}
                        </Badge>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-3 text-xs">
                      <div className="flex items-center justify-between rounded-md bg-muted/40 px-3 py-2">
                        <span>
                          {mascota.sexo} · {mascota.edad}
                        </span>
                        <span className="flex items-center gap-1 font-mono font-semibold">
                          <Weight className="size-3 text-teal-600" />
                          {mascota.peso}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <Link
                          href={`/pacientes/${mascota.id}`}
                          className={cn(
                            ButtonVariants({ variant: "outline", size: "sm" }),
                            "h-8 flex-1 gap-1.5 text-xs"
                          )}
                        >
                          <Eye className="size-3.5" />
                          Ver expediente
                        </Link>
                        <Link
                          href={`/historial/nuevo?paciente=${mascota.id}`}
                          className={cn(
                            ButtonVariants({ variant: "default", size: "sm" }),
                            "h-8 flex-1 gap-1.5 bg-teal-600 text-xs text-white hover:bg-teal-700"
                          )}
                        >
                          <FileText className="size-3.5" />
                          Consulta
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Pestaña 2: Historial de Facturación del cliente */}
            <TabsContent value="facturas">
              <Card className="shadow-xs">
                <CardContent className="pt-6">
                  <div className="overflow-x-auto rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/40">
                          <TableHead>Comprobante</TableHead>
                          <TableHead>Paciente / Concepto</TableHead>
                          <TableHead>Total</TableHead>
                          <TableHead>Estado</TableHead>
                          <TableHead className="text-right">Ver</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {propietario.facturas.map((fac) => (
                          <TableRow key={fac.id}>
                            <TableCell className="font-mono text-xs">
                              <p className="font-semibold">{fac.numero}</p>
                              <p className="text-[11px] text-muted-foreground">
                                {fac.fecha}
                              </p>
                            </TableCell>
                            <TableCell className="text-xs">
                              <p className="font-semibold">{fac.paciente}</p>
                              <p className="text-muted-foreground">
                                {fac.concepto}
                              </p>
                            </TableCell>
                            <TableCell className="font-mono text-xs font-bold">
                              ${fac.total.toFixed(2)}
                            </TableCell>
                            <TableCell>
                              {fac.estado === "Pagada" ? (
                                <Badge className="gap-1 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                                  <CheckCircle2 className="size-3" />
                                  Pagada
                                </Badge>
                              ) : (
                                <Badge className="gap-1 bg-amber-500/15 text-amber-700 dark:text-amber-300">
                                  <Clock className="size-3" />
                                  Pendiente
                                </Badge>
                              )}
                            </TableCell>
                            <TableCell className="text-right">
                              <Link
                                href={`/facturacion/${fac.id}`}
                                className={cn(
                                  ButtonVariants({
                                    variant: "ghost",
                                    size: "icon",
                                  }),
                                  "size-8"
                                )}
                              >
                                <Eye className="size-4" />
                                <span className="sr-only">Ver factura</span>
                              </Link>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Pestaña 3: Citas programadas */}
            <TabsContent value="citas" className="space-y-3">
              {propietario.citas.length === 0 ? (
                <Card className="shadow-xs">
                  <CardContent className="flex flex-col items-center justify-center py-10 text-center">
                    <Calendar className="mb-2 size-7 text-muted-foreground/60" />
                    <p className="font-heading text-sm font-semibold">
                      Sin citas próximas programadas
                    </p>
                    <Link
                      href="/citas/nueva"
                      className={cn(
                        ButtonVariants({ variant: "outline", size: "sm" }),
                        "mt-3 text-xs"
                      )}
                    >
                      Agendar una cita
                    </Link>
                  </CardContent>
                </Card>
              ) : (
                propietario.citas.map((cita) => (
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
                        <p className="text-sm font-semibold">
                          {cita.paciente} — {cita.motivo}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Doctor: {cita.veterinario}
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