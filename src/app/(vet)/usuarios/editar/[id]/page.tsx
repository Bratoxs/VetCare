"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  User,
  ShieldCheck,
  Stethoscope,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Award,
  CheckCircle2,
  Loader2,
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components";
import { getUsuarioById, updateUsuario } from "@/actions";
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

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function EditarUsuarioPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();

  const [cargando, setCargando] = useState(true);
  const [noEncontrado, setNoEncontrado] = useState(false);
  const [codigoUsuario, setCodigoUsuario] = useState("");
  const [nombreOriginal, setNombreOriginal] = useState("");

  const [guardando, setGuardando] = useState(false);
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    nombre: "",
    identificacion: "",
    telefono: "",
    email: "",
    nuevaPassword: "",
    rol: "Veterinario" as RolUsuario,
    especialidad: "",
    registroProfesional: "",
    activo: "true",
  });

  useEffect(() => {
    const cargarUsuario = async () => {
      try {
        setCargando(true);
        const usuario = await getUsuarioById(id);

        if (!usuario) {
          setNoEncontrado(true);
          return;
        }

        setCodigoUsuario(usuario.codigo);
        setNombreOriginal(usuario.nombre);
        setFormData({
          nombre: usuario.nombre,
          identificacion: usuario.identificacion ?? "",
          telefono: usuario.telefono,
          email: usuario.email,
          nuevaPassword: "",
          rol: usuario.rol as RolUsuario,
          especialidad: usuario.especialidad ?? "",
          registroProfesional: usuario.registroProfesional ?? "",
          activo: usuario.activo ? "true" : "false",
        });
      } finally {
        setCargando(false);
      }
    };

    cargarUsuario();
  }, [id]);

  if (cargando) {
    return (
      <div className="flex min-h-[320px] items-center justify-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="size-5 animate-spin text-teal-600" />
        Cargando datos del usuario...
      </div>
    );
  }

  if (noEncontrado) {
    notFound();
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setGuardando(true);

    try {
      const res = await updateUsuario({
        id,
        nombre: formData.nombre,
        identificacion: formData.identificacion,
        telefono: formData.telefono,
        email: formData.email,
        nuevaPassword: formData.nuevaPassword,
        rol: formData.rol,
        especialidad: formData.especialidad,
        registroProfesional: formData.registroProfesional,
        activo: formData.activo === "true",
      });

      if (!res.ok) {
        setError(res.message ?? "Ocurrió un error al actualizar el usuario.");
        return;
      }

      router.push(`/usuarios/${id}`);
      router.refresh();
    } finally {
      setGuardando(false);
    }
  };

  const esMedico =
    formData.rol === "Veterinario" || formData.rol === "Administrador";

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Editar Usuario · ${codigoUsuario}`}
        description={`Modifica los datos, permisos o credenciales de ${nombreOriginal}.`}
      >
        <Link
          href={`/usuarios/${id}`}
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <ArrowLeft className="size-4" />
          Volver al perfil
        </Link>
      </PageHeader>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="rounded-md border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Columna izquierda: Datos personales, credenciales y perfil clínico (8 cols) */}
          <div className="space-y-6 lg:col-span-8">
            <Card className="shadow-xs">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-heading text-base">
                  <User className="size-4 text-teal-600 dark:text-teal-400" />
                  Datos Personales
                </CardTitle>
                <CardDescription>
                  Información de identificación del miembro del equipo.
                </CardDescription>
              </CardHeader>

              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="nombre">
                    Nombre completo (con título si aplica){" "}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="nombre"
                    value={formData.nombre}
                    onChange={(e) => handleChange("nombre", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="identificacion">Cédula / Documento</Label>
                  <Input
                    id="identificacion"
                    value={formData.identificacion}
                    onChange={(e) =>
                      handleChange("identificacion", e.target.value)
                    }
                    className="font-mono"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="telefono" className="flex items-center gap-1.5">
                    <Phone className="size-3.5 text-muted-foreground" />
                    Teléfono de contacto <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="telefono"
                    type="tel"
                    value={formData.telefono}
                    onChange={(e) => handleChange("telefono", e.target.value)}
                    className="font-mono"
                    required
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-xs">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-heading text-base">
                  <Lock className="size-4 text-teal-600 dark:text-teal-400" />
                  Credenciales y Seguridad
                </CardTitle>
                <CardDescription>
                  Actualiza el correo de acceso o establece una nueva contraseña
                  si es necesario.
                </CardDescription>
              </CardHeader>

              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-1.5">
                    <Mail className="size-3.5 text-muted-foreground" />
                    Correo electrónico <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="nuevaPassword">
                    Nueva contraseña (opcional)
                  </Label>
                  <div className="relative">
                    <Input
                      id="nuevaPassword"
                      type={mostrarPassword ? "text" : "password"}
                      placeholder="Dejar en blanco para no cambiar"
                      minLength={8}
                      value={formData.nuevaPassword}
                      onChange={(e) =>
                        handleChange("nuevaPassword", e.target.value)
                      }
                      className="pr-10 font-mono text-xs"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => setMostrarPassword((prev) => !prev)}
                      aria-label="Mostrar u ocultar contraseña"
                      className="absolute top-1/2 right-1 size-7 -translate-y-1/2 text-muted-foreground"
                    >
                      {mostrarPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {esMedico && (
              <Card className="shadow-xs">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-heading text-base">
                    <Stethoscope className="size-4 text-teal-600 dark:text-teal-400" />
                    Perfil Clínico y Registro Profesional
                  </CardTitle>
                  <CardDescription>
                    Estos datos se imprimen en las recetas médicas y
                    certificados.
                  </CardDescription>
                </CardHeader>

                <CardContent className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="especialidad">Especialidad médica</Label>
                    <Input
                      id="especialidad"
                      value={formData.especialidad}
                      onChange={(e) =>
                        handleChange("especialidad", e.target.value)
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="registroProfesional"
                      className="flex items-center gap-1.5"
                    >
                      <Award className="size-3.5 text-muted-foreground" />
                      N° Registro SENESCYT / Colegio
                    </Label>
                    <Input
                      id="registroProfesional"
                      value={formData.registroProfesional}
                      onChange={(e) =>
                        handleChange("registroProfesional", e.target.value)
                      }
                      className="font-mono text-xs"
                    />
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Columna derecha: Rol, Estado y Guardado (4 cols) */}
          <div className="space-y-6 lg:col-span-4">
            <Card className="shadow-xs">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-heading text-base">
                  <ShieldCheck className="size-4 text-teal-600 dark:text-teal-400" />
                  Rol y Estado de Cuenta
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="rol">
                    Rol en la clínica <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.rol}
                    onValueChange={(val) =>
                      handleChange("rol", (val as RolUsuario) ?? "Veterinario")
                    }
                  >
                    <SelectTrigger id="rol">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Veterinario">Veterinario</SelectItem>
                      <SelectItem value="Recepcion">Recepción</SelectItem>
                      <SelectItem value="Administrador">
                        Administrador
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 rounded-lg border bg-muted/30 p-3 text-xs">
                  <p className="font-semibold text-foreground">
                    Permisos incluidos ({getRolLabel(formData.rol)}):
                  </p>
                  <ul className="space-y-1.5 text-muted-foreground">
                    {permisosPorRol[formData.rol].map((permiso) => (
                      <li key={permiso} className="flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                        <span>{permiso}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="activo">Estado de la cuenta</Label>
                  <Select
                    value={formData.activo}
                    onValueChange={(val) =>
                      handleChange("activo", val ?? "true")
                    }
                  >
                    <SelectTrigger id="activo">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="true">Activo (habilitado)</SelectItem>
                      <SelectItem value="false">
                        Inactivo (suspendido)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card className="border-teal-500/20 bg-teal-500/[0.03] shadow-xs">
              <CardContent className="space-y-3 pt-6">
                <p className="text-xs text-muted-foreground">
                  Los cambios de rol o estado se aplicarán de inmediato sobre el
                  perfil{" "}
                  <span className="font-mono font-semibold text-foreground">
                    {codigoUsuario}
                  </span>
                  .
                </p>

                <div className="flex flex-col gap-2 pt-2">
                  <Button
                    type="submit"
                    disabled={guardando}
                    className="w-full gap-2 bg-teal-600 text-white hover:bg-teal-700"
                  >
                    {guardando ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Guardando cambios...
                      </>
                    ) : (
                      <>
                        <Save className="size-4" />
                        Guardar cambios
                      </>
                    )}
                  </Button>

                  <Link
                    href={`/usuarios/${id}`}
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
    </div>
  );
}