"use client";

import { useState } from "react";
import {
  Save,
  User,
  ShieldCheck,
  Stethoscope,
  Mail,
  Phone,
  Lock,
  Award,
  CheckCircle2,
  Loader2,
  Info,
  IdCard,
  UserRoundPen,
  IdCardLanyard,
  Plus,
  AlertCircle,
} from "lucide-react";
import {
  Input,
  Button,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  Alert,
  AlertTitle,
  AlertDescription,
} from "@/components";
import { createUsuario } from "@/actions/usuarios/create-usuario";
import { RolUsuario } from "@/interfaces/usuario.interface";

import { soloLetrasYTitulo, soloNumeros } from "@/utils/formatters";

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

const initialState = {
  nombre: "",
  identificacion: "",
  telefono: "",
  email: "",
  rol: "Veterinario" as RolUsuario,
  especialidad: "",
  registroProfesional: "",
};

interface NuevoUsuarioSheetProps {
  onSuccess?: (nombreUsuario: string) => void;
}

export function NuevoUsuarioSheet({ onSuccess }: NuevoUsuarioSheetProps) {
  const [open, setOpen] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState(initialState);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setFormData(initialState);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (formData.nombre.trim().length < 3) {
      setError("Ingresa un nombre completo válido.");
      return;
    }

    if (formData.identificacion.length !== 10) {
      setError("La cédula debe tener exactamente 10 dígitos.");
      return;
    }

    if (formData.telefono.length !== 10) {
      setError("El teléfono debe tener exactamente 10 dígitos.");
      return;
    }

    setGuardando(true);

    try {
      const res = await createUsuario({
        ...formData,
        nombre: formData.nombre.trim(),
        email: formData.email.trim().toLowerCase(),
        especialidad: formData.especialidad.trim(),
        registroProfesional: formData.registroProfesional.trim(),
      });

      if (!res.ok) {
        setError(res.message ?? "Ocurrió un error al crear el usuario.");
        return;
      }

      const nombreCreado = formData.nombre.trim();
      resetForm();
      setOpen(false);
      onSuccess?.(nombreCreado);
    } catch {
      setError("Error de conexión con el servidor. Intenta nuevamente.");
    } finally {
      setGuardando(false);
    }
  };

  const esMedico =
    formData.rol === "Veterinario" || formData.rol === "Administrador";

  // En pantalla grande (laptop / PC): abre el Sheet más ancho
  return (
    <>
      <Button
        type="button"
        onClick={() => {
          resetForm();
          setOpen(true);
        }}
        className="gap-2 bg-teal-600 text-white hover:bg-teal-700"
      >
        <Plus className="size-4" />
        Nuevo usuario
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          className="w-full gap-0 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-2xl data-[side=right]:lg:max-w-3xl"
        >
          <SheetHeader className="border-b px-6 py-4">
            <SheetTitle className="font-heading text-base font-bold">
              Registrar Nuevo Usuario
            </SheetTitle>
            <SheetDescription>
              Crea una cuenta para personal veterinario, recepción o
              administración.
            </SheetDescription>
          </SheetHeader>

          <form
            onSubmit={handleSubmit}
            className="flex flex-1 flex-col overflow-hidden"
          >
            {/* Contenido con scroll */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
              {/* Sección 1: Datos Personales */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
                  <User className="size-4 text-teal-600 dark:text-teal-400" />
                  Datos Personales
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="nombre" className="flex items-center gap-1.5">
                      <UserRoundPen className="size-3.5 text-muted-foreground" />
                      Nombre completo (con título si aplica){" "}
                      <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="nombre"
                      placeholder="Ej. Dra. Camila Ortiz, Daniela Villacís..."
                      value={formData.nombre}
                      onChange={(e) =>
                        handleChange("nombre", soloLetrasYTitulo(e.target.value))
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="identificacion"
                      className="flex items-center gap-1.5"
                    >
                      <IdCard className="size-3.5 text-muted-foreground" />
                      Cédula / Documento <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="identificacion"
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      placeholder="Ej. 1722904815"
                      value={formData.identificacion}
                      onChange={(e) =>
                        handleChange("identificacion", soloNumeros(e.target.value))
                      }
                      maxLength={10}
                      className="font-mono"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="telefono"
                      className="flex items-center gap-1.5"
                    >
                      <Phone className="size-3.5 text-muted-foreground" />
                      Teléfono de contacto{" "}
                      <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="telefono"
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      placeholder="Ej. 0984442020"
                      value={formData.telefono}
                      onChange={(e) =>
                        handleChange("telefono", soloNumeros(e.target.value))
                      }
                      maxLength={10}
                      className="font-mono"
                      required
                    />
                  </div>
                </div>
              </div>

              <hr className="border-border" />

              {/* Sección 2: Credenciales de Acceso */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
                  <Lock className="size-4 text-teal-600 dark:text-teal-400" />
                  Credenciales de Acceso
                </h3>

                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-1.5">
                    <Mail className="size-3.5 text-muted-foreground" />
                    Correo electrónico <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="usuario@vetcare.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                  />
                </div>

                <div className="flex items-start gap-2.5 rounded-lg border border-teal-500/25 bg-teal-500/[0.06] p-3 text-xs text-teal-900 dark:text-teal-200">
                  <Info className="mt-0.5 size-4 shrink-0 text-teal-600 dark:text-teal-400" />
                  <p>
                    Por favor,{" "}
                    <span className="font-semibold">
                      revisa bien el correo electrónico
                    </span>{" "}
                    antes de registrar al usuario, ya que la{" "}
                    <span className="font-semibold">contraseña temporal</span> será enviada a
                    esa dirección.
                  </p>
                </div>
              </div>

              <hr className="border-border" />

              {/* Sección 3: Rol y Permisos */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
                  <ShieldCheck className="size-4 text-teal-600 dark:text-teal-400" />
                  Rol y Permisos
                </h3>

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
              </div>

              {/* Sección 4: Perfil Clínico (solo Médico / Admin) */}
              {esMedico && (
                <>
                  <hr className="border-border" />
                  <div className="space-y-4">
                    <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
                      <Stethoscope className="size-4 text-teal-600 dark:text-teal-400" />
                      Perfil Clínico y Registro Profesional
                    </h3>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label
                          htmlFor="especialidad"
                          className="flex items-center gap-1.5"
                        >
                          <IdCardLanyard className="size-3.5 text-muted-foreground" />
                          Especialidad médica
                        </Label>
                        <Input
                          id="especialidad"
                          placeholder="Ej. Medicina Interna, Cirugía..."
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
                          placeholder="Ej. Reg. SENESCYT 1005-14"
                          value={formData.registroProfesional}
                          onChange={(e) =>
                            handleChange("registroProfesional", e.target.value)
                          }
                          className="font-mono text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer fijo abajo */}
            <div className="border-t bg-muted/20">
              {error && (
                <div className="px-6 pt-4">
                  <Alert variant="destructive">
                    <AlertCircle className="size-4" />
                    <AlertTitle>Error al guardar</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                </div>
              )}

              <SheetFooter className="flex-row justify-end gap-2 px-6 py-4">
                <Button
                  type="button"
                  variant="outline"
                  disabled={guardando}
                  onClick={() => setOpen(false)}
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  disabled={guardando}
                  className="gap-2 bg-teal-600 text-white hover:bg-teal-700"
                >
                  {guardando ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Creando usuario...
                    </>
                  ) : (
                    <>
                      <Save className="size-4" />
                      Guardar usuario
                    </>
                  )}
                </Button>
              </SheetFooter>
            </div>
          </form>
        </SheetContent>
      </Sheet>
    </>
  );
}