import Link from "next/link";
import {
  Calendar,
  PawPrint,
  DollarSign,
  AlertTriangle,
  Plus,
  Clock,
  ArrowUpRight,
  Syringe,
  Stethoscope,
} from "lucide-react";
import { 
  PageHeader,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Badge,
  ButtonVariants
} from "@/components";

import { cn } from "@/lib/utils";

// Datos de prueba (Mock data) para visualizar el maquetado
const stats = [
  {
    title: "Citas de Hoy",
    value: "14",
    description: "+2 respecto a ayer",
    icon: Calendar,
    accent: "text-teal-600 dark:text-teal-400",
    bg: "bg-teal-500/10",
  },
  {
    title: "Pacientes Activos",
    value: "328",
    description: "+18 este mes",
    icon: PawPrint,
    accent: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    title: "Ingresos del Día",
    value: "$485.00",
    description: "9 consultas facturadas",
    icon: DollarSign,
    accent: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    title: "Stock Bajo",
    value: "4",
    description: "Productos por reponer",
    icon: AlertTriangle,
    accent: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-500/10",
  },
];

const citasHoy = [
  {
    id: "1",
    hora: "09:30",
    paciente: "Max",
    especie: "Perro · Golden Retriever",
    propietario: "Carlos Mendoza",
    motivo: "Vacunación anual",
    estado: "En consulta",
  },
  {
    id: "2",
    hora: "10:15",
    paciente: "Luna",
    especie: "Gato · Siamés",
    propietario: "Ana Lucía Torres",
    motivo: "Control post-operatorio",
    estado: "En espera",
  },
  {
    id: "3",
    hora: "11:00",
    paciente: "Rocky",
    especie: "Perro · Bulldog Francés",
    propietario: "Javier Paredes",
    motivo: "Dermatitis / Revisión",
    estado: "Programada",
  },
  {
    id: "4",
    hora: "12:00",
    paciente: "Mía",
    especie: "Gato · Persa",
    propietario: "Sofía Zambrano",
    motivo: "Desparasitación",
    estado: "Programada",
  },
];

const alertasClinicas = [
  {
    id: "a1",
    tipo: "Inventario",
    titulo: "Vacuna Séxtuple Canina",
    detalle: "Quedan solo 3 dosis en refrigeración",
    urgencia: "alta",
  },
  {
    id: "a2",
    tipo: "Inventario",
    titulo: "Amoxicilina 250mg",
    detalle: "Stock mínimo alcanzado (5 cajas)",
    urgencia: "media",
  },
  {
    id: "a3",
    tipo: "Recordatorio",
    titulo: "Refuerzo Rabia · Toby",
    detalle: "Propietario: Luis Andrade · Pendiente confirmar",
    urgencia: "baja",
  },
];

function getEstadoBadge(estado: string) {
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
    default:
      return <Badge variant="secondary">Programada</Badge>;
  }
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Cabecera con acciones rápidas */}
      <PageHeader
        title="Panel Principal"
        description="Resumen operativo y agenda clínica del día."
      >
        <Link
          href="/pacientes/nuevo"
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <PawPrint className="size-4" />
          Nuevo paciente
        </Link>
        <Link
          href="/citas/nueva"
          className={cn(
            ButtonVariants({ variant: "default" }),
            "gap-2 bg-teal-600 text-white hover:bg-teal-700"
          )}
        >
          <Plus className="size-4" />
          Agendar cita
        </Link>
      </PageHeader>

      {/* Tarjetas de KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={cn("rounded-lg p-2", stat.bg)}>
                <stat.icon className={cn("size-4", stat.accent)} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="font-mono text-2xl font-bold tracking-tight">
                {stat.value}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Sección principal: Agenda del día (2/3) + Alertas y accesos (1/3) */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Agenda de Citas de Hoy */}
        <Card className="shadow-xs lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-heading text-lg">
                Próximas Citas de Hoy
              </CardTitle>
              <CardDescription>
                Pacientes programados para atención médica
              </CardDescription>
            </div>
            <Link
              href="/citas"
              className={cn(
                ButtonVariants({ variant: "ghost", size: "sm" }),
                "gap-1 text-teal-600 dark:text-teal-400"
              )}
            >
              Ver agenda
              <ArrowUpRight className="size-4" />
            </Link>
          </CardHeader>

          <CardContent className="space-y-3">
            {citasHoy.map((cita) => (
              <div
                key={cita.id}
                className="flex flex-col justify-between gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/40 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3 sm:items-center">
                  <div className="flex items-center gap-1.5 rounded-md bg-muted px-2.5 py-1.5 font-mono text-xs font-semibold">
                    <Clock className="size-3.5 text-muted-foreground" />
                    {cita.hora}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{cita.paciente}</span>
                      <span className="text-xs text-muted-foreground">
                        ({cita.especie})
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Dueño: {cita.propietario} ·{" "}
                      <span className="text-foreground/80">{cita.motivo}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 sm:justify-end">
                  {getEstadoBadge(cita.estado)}
                  <Link
                    href={`/historial/nuevo?paciente=${cita.id}`}
                    className={cn(
                      ButtonVariants({ variant: "outline", size: "sm" }),
                      "h-8 gap-1.5 text-xs"
                    )}
                  >
                    <Stethoscope className="size-3.5" />
                    Atender
                  </Link>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Columna derecha: Alertas clínicas y de inventario */}
        <Card className="shadow-xs">
          <CardHeader>
            <CardTitle className="font-heading text-lg">
              Alertas y Avisos
            </CardTitle>
            <CardDescription>
              Insumos críticos y vacunas pendientes
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3">
            {alertasClinicas.map((alerta) => (
              <div
                key={alerta.id}
                className="flex items-start gap-3 rounded-lg border p-3"
              >
                <div
                  className={cn(
                    "mt-0.5 rounded-md p-1.5",
                    alerta.urgencia === "alta"
                      ? "bg-red-500/10 text-red-600 dark:text-red-400"
                      : alerta.urgencia === "media"
                      ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                      : "bg-teal-500/10 text-teal-600 dark:text-teal-400"
                  )}
                >
                  {alerta.tipo === "Inventario" ? (
                    <AlertTriangle className="size-4" />
                  ) : (
                    <Syringe className="size-4" />
                  )}
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {alerta.titulo}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {alerta.detalle}
                  </p>
                </div>
              </div>
            ))}

            <Link
              href="/inventario"
              className={cn(
                ButtonVariants({ variant: "outline" }),
                "mt-2 w-full justify-center text-xs"
              )}
            >
              Revisar inventario completo
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}