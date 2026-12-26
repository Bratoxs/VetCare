"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  ShieldCheck,
  Stethoscope,
  Headphones,
  Mail,
  Phone,
  Pencil,
  UserCheck,
  UserX,
  Eye,
  AlertTriangle,
  Loader2,
  CheckCircle2,
  X,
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  NuevoUsuarioSheet,
  DetalleUsuarioSheet,
  Alert,
  AlertTitle,
  AlertDescription,
} from "@/components";
import { getUsuariosPagination, toggleUsuarioEstado } from "@/actions";
import { Usuario, RolUsuario } from "@/interfaces/usuario.interface";
import { cn } from "@/lib/utils";

const filtrosRol: { label: string; value: "TODOS" | RolUsuario }[] = [
  { label: "Todos", value: "TODOS" },
  { label: "Administrador", value: "Administrador" },
  { label: "Veterinario", value: "Veterinario" },
  { label: "Recepción", value: "Recepcion" },
];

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

function getRolBadge(rol: RolUsuario) {
  switch (rol) {
    case "Administrador":
      return (
        <Badge className="gap-1 bg-purple-500/15 text-purple-700 hover:bg-purple-500/20 dark:text-purple-300">
          <ShieldCheck className="size-3" />
          Administrador
        </Badge>
      );
    case "Veterinario":
      return (
        <Badge className="gap-1 bg-teal-500/15 text-teal-700 hover:bg-teal-500/20 dark:text-teal-300">
          <Stethoscope className="size-3" />
          Veterinario
        </Badge>
      );
    default:
      return (
        <Badge className="gap-1 bg-blue-500/15 text-blue-700 hover:bg-blue-500/20 dark:text-blue-300">
          <Headphones className="size-3" />
          Recepción
        </Badge>
      );
  }
}

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [cargando, setCargando] = useState(true);
  const [actualizandoEstado, setActualizandoEstado] = useState(false);
  const [errorEstado, setErrorEstado] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState("");
  const [rolFiltro, setRolFiltro] = useState<"TODOS" | RolUsuario>("TODOS");

  // Estado para controlar el modal de confirmación
  const [usuarioConfirmar, setUsuarioConfirmar] = useState<Usuario | null>(
    null
  );

  // Estado para controlar el Sheet de detalle
  const [usuarioDetalle, setUsuarioDetalle] = useState<Usuario | null>(null);

  const [mensajeExito, setMensajeExito] = useState<string | null>(null);

  const cargarUsuarios = async () => {
    try {
      setCargando(true);
      const data = await getUsuariosPagination();
      setUsuarios(data);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const handleUsuarioCreado = (nombreUsuario: string) => {
    setMensajeExito(`El usuario ${nombreUsuario} se registró correctamente.`);
    cargarUsuarios();

    setTimeout(() => {
      setMensajeExito(null);
    }, 4000);
  };

  const confirmarCambioEstado = async () => {
    if (!usuarioConfirmar) return;

    try {
      setActualizandoEstado(true);
      setErrorEstado(null);

      const res = await toggleUsuarioEstado(
        usuarioConfirmar.id,
        usuarioConfirmar.activo
      );

      if (!res.ok) {
        setErrorEstado(res.message ?? "No se pudo actualizar el estado.");
        return;
      }

      setUsuarios((prev) =>
        prev.map((u) =>
          u.id === usuarioConfirmar.id ? { ...u, activo: !u.activo } : u
        )
      );
      setUsuarioConfirmar(null);
    } finally {
      setActualizandoEstado(false);
    }
  };

  const usuariosFiltrados = usuarios.filter((user) => {
    const coincideRol = rolFiltro === "TODOS" || user.rol === rolFiltro;
    const texto = busqueda.toLowerCase();
    const coincideTexto =
      user.nombre.toLowerCase().includes(texto) ||
      user.email.toLowerCase().includes(texto) ||
      user.codigo.toLowerCase().includes(texto) ||
      (user.especialidad?.toLowerCase().includes(texto) ?? false);

    return coincideRol && coincideTexto;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Usuarios y Personal"
        description="Administra el equipo médico, recepción, roles y accesos al sistema VetCare."
      >
        <NuevoUsuarioSheet onSuccess={handleUsuarioCreado} />
      </PageHeader>

      {errorEstado && (
        <div className="rounded-md border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-300">
          {errorEstado}
        </div>
      )}

      {mensajeExito && (
        <div className="fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 animate-in fade-in slide-in-from-top-2">
          <Alert className="border-emerald-500/30 bg-emerald-50 pr-10 text-emerald-900 shadow-lg dark:bg-emerald-950/95 dark:text-emerald-100">
            <CheckCircle2 className="size-4 text-emerald-600 dark:text-emerald-400" />
            <AlertTitle>Registro exitoso</AlertTitle>
            <AlertDescription>{mensajeExito}</AlertDescription>
            <button
              type="button"
              onClick={() => setMensajeExito(null)}
              className="absolute top-3 right-3 rounded-sm opacity-70 hover:opacity-100"
              aria-label="Cerrar alerta"
            >
              <X className="size-4" />
            </button>
          </Alert>
        </div>
      )}

      <Card className="shadow-xs">
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre, correo, código o especialidad..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="pl-9"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {filtrosRol.map((filtro) => (
                <Button
                  key={filtro.value}
                  type="button"
                  size="sm"
                  variant={rolFiltro === filtro.value ? "default" : "outline"}
                  onClick={() => setRolFiltro(filtro.value)}
                  className={cn(
                    "h-8 text-xs",
                    rolFiltro === filtro.value &&
                      "bg-teal-600 text-white hover:bg-teal-700"
                  )}
                >
                  {filtro.label}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="border-b border-teal-500/20 bg-teal-500/[0.07] hover:bg-teal-500/[0.07] dark:bg-teal-500/[0.12] dark:hover:bg-teal-500/[0.12]">
                  <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                    Código
                  </TableHead>
                  <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                    Colaborador
                  </TableHead>
                  <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                    Rol
                  </TableHead>
                  <TableHead className="hidden font-semibold text-teal-950 md:table-cell dark:text-teal-200">
                    Contacto
                  </TableHead>
                  <TableHead className="font-semibold text-teal-950 dark:text-teal-200">
                    Estado
                  </TableHead>
                  <TableHead className="text-right font-semibold text-teal-950 dark:text-teal-200">
                    Acciones
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {cargando ? (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="h-28 text-center text-sm text-muted-foreground"
                    >
                      <div className="flex items-center justify-center gap-2">
                        <Loader2 className="size-4 animate-spin text-teal-600" />
                        Cargando usuarios...
                      </div>
                    </TableCell>
                  </TableRow>
                ) : usuariosFiltrados.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="h-24 text-center text-sm text-muted-foreground"
                    >
                      No se encontraron usuarios registrados.
                    </TableCell>
                  </TableRow>
                ) : (
                  usuariosFiltrados.map((user) => (
                    <TableRow
                      key={user.id}
                      className={cn(!user.activo && "opacity-65")}
                    >
                      <TableCell className="font-mono text-xs font-semibold">
                        {user.codigo}
                      </TableCell>

                      <TableCell>
                        <div>
                          <button
                            type="button"
                            onClick={() => setUsuarioDetalle(user)}
                            className="text-left font-heading text-sm font-bold hover:text-teal-600 hover:underline dark:hover:text-teal-400"
                          >
                            {user.nombre}
                          </button>
                          {user.especialidad && (
                            <p className="text-xs text-muted-foreground">
                              {user.especialidad}
                            </p>
                          )}
                        </div>
                      </TableCell>

                      <TableCell>{getRolBadge(user.rol)}</TableCell>

                      <TableCell className="hidden md:table-cell">
                        <div className="space-y-0.5 text-xs">
                          <p className="flex items-center gap-1.5 text-muted-foreground">
                            <Mail className="size-3" />
                            {user.email}
                          </p>
                          <p className="flex items-center gap-1.5 font-mono text-muted-foreground">
                            <Phone className="size-3" />
                            {user.telefono}
                          </p>
                        </div>
                      </TableCell>

                      <TableCell>
                        {user.activo ? (
                          <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                            Activo
                          </Badge>
                        ) : (
                          <Badge className="bg-red-500/15 text-red-700 dark:text-red-300">
                            Inactivo
                          </Badge>
                        )}
                      </TableCell>

                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            title="Ver perfil"
                            onClick={() => setUsuarioDetalle(user)}
                            className="size-8"
                          >
                            <Eye className="size-4" />
                            <span className="sr-only">Ver perfil</span>
                          </Button>

                          <Link
                            href={`/usuarios/editar/${user.id}`}
                            title="Editar usuario"
                            className={cn(
                              ButtonVariants({ variant: "ghost", size: "icon" }),
                              "size-8"
                            )}
                          >
                            <Pencil className="size-4" />
                            <span className="sr-only">Editar</span>
                          </Link>

                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            title={
                              user.activo
                                ? "Desactivar usuario"
                                : "Reactivar usuario"
                            }
                            onClick={() => setUsuarioConfirmar(user)}
                            className={cn(
                              "size-8",
                              user.activo
                                ? "text-red-500 hover:bg-red-500/10 hover:text-red-600"
                                : "text-emerald-600 hover:bg-emerald-500/10 hover:text-emerald-700"
                            )}
                          >
                            {user.activo ? (
                              <UserX className="size-4" />
                            ) : (
                              <UserCheck className="size-4" />
                            )}
                            <span className="sr-only">
                              {user.activo ? "Desactivar" : "Reactivar"}
                            </span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Sheet de detalle del usuario */}
      <DetalleUsuarioSheet
        usuario={usuarioDetalle}
        open={!!usuarioDetalle}
        onOpenChange={(open) => {
          if (!open) setUsuarioDetalle(null);
        }}
      />

      {/* Diálogo de confirmación para Desactivar / Reactivar */}
      <AlertDialog
        open={!!usuarioConfirmar}
        onOpenChange={(open) => {
          if (!open && !actualizandoEstado) setUsuarioConfirmar(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 font-heading">
              <AlertTriangle
                className={cn(
                  "size-5",
                  usuarioConfirmar?.activo
                    ? "text-red-500"
                    : "text-emerald-600 dark:text-emerald-400"
                )}
              />
              {usuarioConfirmar?.activo
                ? "¿Desactivar cuenta de usuario?"
                : "¿Reactivar cuenta de usuario?"}
            </AlertDialogTitle>

            <AlertDialogDescription className="space-y-2 pt-1 text-sm">
              {usuarioConfirmar?.activo ? (
                <>
                  Estás a punto de suspender el acceso de{" "}
                  <span className="font-semibold text-foreground">
                    {usuarioConfirmar.nombre}
                  </span>{" "}
                  ({getRolLabel(usuarioConfirmar.rol)}). No podrá iniciar sesión
                  en VetCare hasta que vuelvas a habilitar su cuenta.
                </>
              ) : (
                <>
                  Estás a punto de restablecer el acceso de{" "}
                  <span className="font-semibold text-foreground">
                    {usuarioConfirmar?.nombre}
                  </span>{" "}
                  (
                  {usuarioConfirmar
                    ? getRolLabel(usuarioConfirmar.rol)
                    : ""}
                  ). Podrá volver a ingresar al sistema con sus credenciales
                  habituales.
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={actualizandoEstado}>
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={actualizandoEstado}
              onClick={confirmarCambioEstado}
              className={cn(
                "text-white",
                usuarioConfirmar?.activo
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-teal-600 hover:bg-teal-700"
              )}
            >
              {actualizandoEstado ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="size-4 animate-spin" />
                  Actualizando...
                </span>
              ) : usuarioConfirmar?.activo ? (
                "Sí, desactivar usuario"
              ) : (
                "Sí, reactivar usuario"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}