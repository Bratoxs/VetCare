import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Pencil,
  User,
  ShieldCheck,
  Stethoscope,
  Mail,
  Phone,
  IdCard,
  Award,
  CheckCircle2,
  XCircle,
  Calendar,
  Clock,
  Activity,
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
} from "@/components";
import { prisma } from "@/lib/prisma";
import { RolUsuario } from "@/interfaces/usuario.interface";
import { cn } from "@/lib/utils";

const permisosPorRol: Record<RolUsuario, string[]> = {
  Administrador: [
    "Acceso total a todos los módulos clínicos y administrativos",
    "Gestión de usuarios, roles, inventario y reportes financieros",
    "Puede atender consultas y firmar recetas médicas",
  ],
  Veterinario: [
    "Gestión de expedientes, consultas médicas, vacunas y recetas",
    "Visualización y atención de citas asignadas en agenda",
    "Consulta de disponibilidad de medicamentos en inventario",
  ],
  Recepcion: [
    "Registro de propietarios, pacientes y agendamiento de citas",
    "Emisión de facturas, cobros y control de caja diaria",
    "Visualización de historial básico sin edición de diagnósticos",
  ],
};

function getRolLabel(rol: RolUsuario) {
  switch (rol) {
    case "Administrador":
      return "Administrador";
    case "Veterinario":
      return "Veterinario";
    default:
      return "Recepción";
  }
}

function formatearFecha(fecha?: Date | string | null, incluirHora = false) {
  if (!fecha) return "Sin registro";
  const date = new Date(fecha);
  return new Intl.DateTimeFormat("es-EC", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...(incluirHora ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(date);
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function UsuarioDetallePage({ params }: PageProps) {
  const { id } = await params;

  const usuario = await prisma.usuario.findUnique({
    where: { id },
  });

  if (!usuario) {
    notFound();
  }

  const rol = usuario.rol as RolUsuario;
  const rolLabel = getRolLabel(rol);
  const esMedico = rol === "Veterinario" || rol === "Administrador";

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${usuario.nombre} · ${usuario.codigo}`}
        description={`${rolLabel}${usuario.especialidad ? ` · ${usuario.especialidad}` : ""}`}
      >
        <Link
          href="/usuarios"
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <ArrowLeft className="size-4" />
          Volver
        </Link>

        <Link
          href={`/usuarios/${usuario.id}/editar`}
          className={cn(
            ButtonVariants({ variant: "default" }),
            "gap-2 bg-teal-600 text-white hover:bg-teal-700"
          )}
        >
          <Pencil className="size-4" />
          Editar usuario
        </Link>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Columna izquierda: Perfil y Credenciales (4 cols) */}
        <div className="space-y-6 lg:col-span-4">
          <Card className="shadow-xs">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
                    <User className="size-5" />
                  </div>
                  <div>
                    <CardTitle className="font-heading text-lg">
                      {usuario.nombre}
                    </CardTitle>
                    <CardDescription>{rolLabel}</CardDescription>
                  </div>
                </div>

                {usuario.activo ? (
                  <Badge className="gap-1 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="size-3" />
                    Activo
                  </Badge>
                ) : (
                  <Badge className="gap-1 bg-red-500/15 text-red-700 dark:text-red-300">
                    <XCircle className="size-3" />
                    Inactivo
                  </Badge>
                )}
              </div>
            </CardHeader>

            <CardContent className="space-y-3 text-xs">
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between border-b pb-1.5">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <IdCard className="size-3.5" />
                    Cédula:
                  </span>
                  <span className="font-mono font-semibold">
                    {usuario.identificacion || "No registrada"}
                  </span>
                </div>

                <div className="flex items-center justify-between border-b pb-1.5">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Phone className="size-3.5" />
                    Teléfono:
                  </span>
                  <span className="font-mono font-semibold">
                    {usuario.telefono}
                  </span>
                </div>

                <div className="flex items-center justify-between border-b pb-1.5">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Mail className="size-3.5" />
                    Correo:
                  </span>
                  <span className="truncate font-medium">{usuario.email}</span>
                </div>

                <div className="flex items-center justify-between border-b pb-1.5">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Calendar className="size-3.5" />
                    Ingreso:
                  </span>
                  <span className="font-mono">
                    {formatearFecha(usuario.createdAt)}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="size-3.5" />
                    Último acceso:
                  </span>
                  <span className="font-mono text-foreground">
                    {formatearFecha(usuario.ultimoAcceso, true)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Perfil clínico (solo si es Veterinario o Administrador) */}
          {esMedico && (
            <Card className="shadow-xs">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 font-heading text-base">
                  <Stethoscope className="size-4 text-teal-600 dark:text-teal-400" />
                  Registro Profesional
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-2.5 text-xs">
                <div>
                  <span className="text-muted-foreground">Especialidad:</span>
                  <p className="mt-0.5 font-semibold">
                    {usuario.especialidad || "Medicina Veterinaria General"}
                  </p>
                </div>

                <div className="border-t pt-2">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Award className="size-3.5 text-teal-600 dark:text-teal-400" />
                    Habilitación profesional:
                  </span>
                  <p className="mt-0.5 font-mono font-semibold">
                    {usuario.registroProfesional || "Pendiente de registro"}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Columna derecha: Métricas, Permisos y Actividad (8 cols) */}
        <div className="space-y-6 lg:col-span-8">
          {/* Métricas operativas (temporales en 0 hasta conectar consultas/citas) */}
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="shadow-xs">
              <CardContent className="p-4">
                <span className="text-xs text-muted-foreground">
                  {esMedico ? "Consultas este mes" : "Facturas recientes"}
                </span>
                <p className="mt-1 font-mono text-2xl font-bold text-teal-600 dark:text-teal-400">
                  0
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-xs">
              <CardContent className="p-4">
                <span className="text-xs text-muted-foreground">
                  Citas asignadas hoy
                </span>
                <p className="mt-1 font-mono text-2xl font-bold">0</p>
              </CardContent>
            </Card>

            <Card className="shadow-xs">
              <CardContent className="p-4">
                <span className="text-xs text-muted-foreground">
                  {esMedico ? "Pacientes atendidos" : "Estado de cuenta"}
                </span>
                <p className="mt-1 font-mono text-2xl font-bold">
                  {esMedico ? 0 : usuario.activo ? "Habilitada" : "Suspendida"}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Permisos del rol */}
          <Card className="shadow-xs">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <ShieldCheck className="size-4 text-teal-600 dark:text-teal-400" />
                Nivel de Acceso y Permisos ({rolLabel})
              </CardTitle>
              <CardDescription>
                Capacidades habilitadas para este perfil dentro de VetCare.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <ul className="space-y-2 text-xs sm:text-sm">
                {permisosPorRol[rol].map((permiso) => (
                  <li key={permiso} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal-600 dark:text-teal-400" />
                    <span>{permiso}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Bitácora de actividad reciente */}
          <Card className="shadow-xs">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 font-heading text-base">
                <Activity className="size-4 text-teal-600 dark:text-teal-400" />
                Actividad Reciente
              </CardTitle>
              <CardDescription>
                Últimas acciones registradas por este usuario en el sistema.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <p className="rounded-lg border border-dashed p-4 text-center text-xs text-muted-foreground">
                Aún no hay actividad clínica o de facturación registrada para
                este usuario.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}