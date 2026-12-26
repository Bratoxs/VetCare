"use client";

import Link from "next/link";
import {
  User,
  ShieldCheck,
  Stethoscope,
  Headphones,
  Mail,
  Phone,
  IdCard,
  Award,
  IdCardLanyard,
  Pencil,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import {
  Badge,
  Button,
  ButtonVariants,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components";
import { Usuario, RolUsuario } from "@/interfaces/usuario.interface";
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

interface DetalleUsuarioSheetProps {
  usuario: Usuario | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DetalleUsuarioSheet({
  usuario,
  open,
  onOpenChange,
}: DetalleUsuarioSheetProps) {
  if (!usuario) return null;

  const esMedico =
    usuario.rol === "Veterinario" || usuario.rol === "Administrador";

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full gap-0 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-2xl data-[side=right]:lg:max-w-3xl"
      >
        <SheetHeader className="border-b px-6 py-4">
          <div className="flex flex-wrap items-center gap-2 pr-8">
            <SheetTitle className="font-heading text-base font-bold">
              {usuario.nombre}
            </SheetTitle>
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
          <SheetDescription className="flex flex-wrap items-center gap-2 pt-1">
            <span className="font-mono text-xs font-semibold text-foreground">
              {usuario.codigo}
            </span>
            <span>•</span>
            {getRolBadge(usuario.rol)}
          </SheetDescription>
        </SheetHeader>

        {/* Contenido con scroll */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          {/* Sección 1: Datos Personales */}
          <div className="space-y-3">
            <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
              <User className="size-4 text-teal-600 dark:text-teal-400" />
              Datos Personales y Contacto
            </h3>

            <div className="grid gap-4 rounded-lg border bg-muted/20 p-4 sm:grid-cols-2">
              <div className="space-y-1">
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <IdCard className="size-3.5" />
                  Cédula / Documento
                </p>
                <p className="font-mono text-sm font-medium">
                  {usuario.identificacion}
                </p>
              </div>

              <div className="space-y-1">
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Phone className="size-3.5" />
                  Teléfono
                </p>
                <p className="font-mono text-sm font-medium">
                  {usuario.telefono}
                </p>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Mail className="size-3.5" />
                  Correo electrónico
                </p>
                <p className="text-sm font-medium break-all">{usuario.email}</p>
              </div>
            </div>
          </div>

          {/* Sección 2: Perfil Clínico (solo Veterinario / Administrador) */}
          {esMedico && (
            <>
              <hr className="border-border" />
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
                  <Stethoscope className="size-4 text-teal-600 dark:text-teal-400" />
                  Perfil Clínico y Registro Profesional
                </h3>

                <div className="grid gap-4 rounded-lg border bg-muted/20 p-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <IdCardLanyard className="size-3.5" />
                      Especialidad médica
                    </p>
                    <p className="text-sm font-medium">
                      {usuario.especialidad || "No especificada"}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Award className="size-3.5" />
                      N° Registro SENESCYT / Colegio
                    </p>
                    <p className="font-mono text-sm font-medium">
                      {usuario.registroProfesional || "No registrado"}
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}

          <hr className="border-border" />

          {/* Sección 3: Permisos del Rol */}
          <div className="space-y-3">
            <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
              <ShieldCheck className="size-4 text-teal-600 dark:text-teal-400" />
              Permisos del Rol ({getRolLabel(usuario.rol)})
            </h3>

            <ul className="space-y-2 rounded-lg border bg-muted/20 p-4 text-sm text-muted-foreground">
              {permisosPorRol[usuario.rol].map((permiso) => (
                <li key={permiso} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal-600 dark:text-teal-400" />
                  <span>{permiso}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer fijo abajo */}
        <SheetFooter className="flex-row justify-end gap-2 border-t bg-muted/20 px-6 py-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cerrar
          </Button>
          <Link
            href={`/usuarios/editar/${usuario.id}`}
            className={cn(
              ButtonVariants({ variant: "default" }),
              "gap-2 bg-teal-600 text-white hover:bg-teal-700"
            )}
          >
            <Pencil className="size-4" />
            Editar usuario
          </Link>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}