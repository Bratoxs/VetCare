"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  User,
  IdCard,
  Phone,
  Mail,
  MapPin,
  FileText,
  ShieldCheck,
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

export default function NuevoPropietarioPage() {
  const router = useRouter();
  const [guardando, setGuardando] = useState(false);

  const [formData, setFormData] = useState({
    tipoIdentificacion: "Cedula",
    identificacion: "",
    nombre: "",
    telefono: "",
    telefonoSecundario: "",
    email: "",
    ciudad: "Quito",
    direccion: "",
    estado: "Activo",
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
      console.log("Propietario registrado:", formData);
      setGuardando(false);
      router.push("/propietarios");
    }, 500);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Registrar Nuevo Propietario"
        description="Ingresa los datos personales, de contacto y facturación del cliente."
      >
        <Link
          href="/propietarios"
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <ArrowLeft className="size-4" />
          Volver a propietarios
        </Link>
      </PageHeader>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Columna izquierda: Datos personales y de contacto (8 cols) */}
          <div className="space-y-6 lg:col-span-8">
            {/* Tarjeta 1: Identificación y Nombre */}
            <Card className="shadow-xs">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-heading text-base">
                  <User className="size-4 text-teal-600 dark:text-teal-400" />
                  Identificación y Datos Personales
                </CardTitle>
                <CardDescription>
                  Información legal del titular para historial y emisión de comprobantes.
                </CardDescription>
              </CardHeader>

              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="tipoIdentificacion">
                    Tipo de documento <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.tipoIdentificacion}
                    onValueChange={(val) =>
                      handleChange("tipoIdentificacion", val ?? "Cedula")
                    }
                  >
                    <SelectTrigger id="tipoIdentificacion">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cedula">Cédula de Identidad</SelectItem>
                      <SelectItem value="Ruc">Ruc</SelectItem>
                      <SelectItem value="Pasaporte">Pasaporte</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="identificacion" className="flex items-center gap-1.5">
                    <IdCard className="size-3.5 text-muted-foreground" />
                    Número de identificación <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="identificacion"
                    placeholder={
                      formData.tipoIdentificacion === "Ruc"
                        ? "Ej. 1718492031001"
                        : "Ej. 1718492031"
                    }
                    maxLength={formData.tipoIdentificacion === "Ruc" ? 13 : 15}
                    value={formData.identificacion}
                    onChange={(e) =>
                      handleChange("identificacion", e.target.value)
                    }
                    className="font-mono"
                    required
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="nombre">
                    Nombres completos / Razón social{" "}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="nombre"
                    placeholder="Ej. Carlos Andrés Mendoza"
                    value={formData.nombre}
                    onChange={(e) => handleChange("nombre", e.target.value)}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Tarjeta 2: Contacto y Ubicación */}
            <Card className="shadow-xs">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-heading text-base">
                  <Phone className="size-4 text-teal-600 dark:text-teal-400" />
                  Contacto y Dirección
                </CardTitle>
                <CardDescription>
                  Canales de comunicación para recordatorios de citas, vacunas y emergencias.
                </CardDescription>
              </CardHeader>

              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="telefono">
                    Teléfono celular principal{" "}
                    <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="telefono"
                    type="tel"
                    placeholder="Ej. 099 123 4567"
                    value={formData.telefono}
                    onChange={(e) => handleChange("telefono", e.target.value)}
                    className="font-mono"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="telefonoSecundario">
                    Teléfono alternativo / Emergencia
                  </Label>
                  <Input
                    id="telefonoSecundario"
                    type="tel"
                    placeholder="Ej. 02 234 5678"
                    value={formData.telefonoSecundario}
                    onChange={(e) =>
                      handleChange("telefonoSecundario", e.target.value)
                    }
                    className="font-mono"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-1.5">
                    <Mail className="size-3.5 text-muted-foreground" />
                    Correo electrónico <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="cliente@correo.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ciudad">Ciudad / Sector</Label>
                  <Input
                    id="ciudad"
                    placeholder="Ej. Quito, Tumbaco, Cumbayá..."
                    value={formData.ciudad}
                    onChange={(e) => handleChange("ciudad", e.target.value)}
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="direccion" className="flex items-center gap-1.5">
                    <MapPin className="size-3.5 text-muted-foreground" />
                    Dirección domiciliaria
                  </Label>
                  <Input
                    id="direccion"
                    placeholder="Ej. Av. Interoceánica y Oswaldo Guayasamín, Conjunto..."
                    value={formData.direccion}
                    onChange={(e) => handleChange("direccion", e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Columna derecha: Estado, Notas y Guardado (4 cols) */}
          <div className="space-y-6 lg:col-span-4">
            <Card className="shadow-xs">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-heading text-base">
                  <ShieldCheck className="size-4 text-teal-600 dark:text-teal-400" />
                  Estado y Preferencias
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="estado">Estado del cliente</Label>
                  <Select
                    value={formData.estado}
                    onValueChange={(val) =>
                      handleChange("estado", val ?? "Activo")
                    }
                  >
                    <SelectTrigger id="estado">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Activo">Activo</SelectItem>
                      <SelectItem value="Inactivo">Inactivo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="observaciones"
                    className="flex items-center gap-1.5"
                  >
                    <FileText className="size-3.5 text-muted-foreground" />
                    Notas administrativas
                  </Label>
                  <Textarea
                    id="observaciones"
                    rows={4}
                    placeholder="Preferencia de horario, contacto autorizado para retirar mascotas, observaciones de crédito..."
                    value={formData.observaciones}
                    onChange={(e) =>
                      handleChange("observaciones", e.target.value)
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Tarjeta de acción y confirmación */}
            <Card className="border-teal-500/20 bg-teal-500/[0.03] shadow-xs">
              <CardContent className="space-y-3 pt-6">
                <p className="text-xs text-muted-foreground">
                  Al guardar, se generará el código{" "}
                  <span className="font-mono font-semibold text-foreground">
                    PROP-XXX
                  </span>{" "}
                  y podrás asociarle una o varias mascotas inmediatamente.
                </p>

                <div className="flex flex-col gap-2 pt-2">
                  <Button
                    type="submit"
                    disabled={guardando}
                    className="w-full gap-2 bg-teal-600 text-white hover:bg-teal-700"
                  >
                    <Save className="size-4" />
                    {guardando
                      ? "Guardando propietario..."
                      : "Guardar propietario"}
                  </Button>

                  <Link
                    href="/propietarios"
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