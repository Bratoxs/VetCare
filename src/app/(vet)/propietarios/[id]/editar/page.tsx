"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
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

const propietariosMock = [
  {
    id: "1",
    codigo: "PROP-001",
    tipoIdentificacion: "Cedula",
    identificacion: "1718492031",
    nombre: "Carlos Mendoza",
    telefono: "099 123 4567",
    telefonoSecundario: "02 234 5678",
    email: "carlos.mendoza@email.com",
    ciudad: "Quito · Tumbaco",
    direccion: "Av. Interoceánica y Oswaldo Guayasamín, Conj. Los Pinos",
    estado: "Activo",
    observaciones:
      "Cliente frecuente. Prefiere citas en horario matutino antes de las 10:30.",
  },
  {
    id: "2",
    codigo: "PROP-002",
    tipoIdentificacion: "Cedula",
    identificacion: "1722904815",
    nombre: "Ana Lucía Torres",
    telefono: "098 765 4321",
    telefonoSecundario: "",
    email: "analucia.torres@email.com",
    ciudad: "Quito · Cumbayá",
    direccion: "Sector La Primavera, Calle B, Casa 12",
    estado: "Activo",
    observaciones:
      "Solicita envío de facturas electrónicas al correo registrado.",
  },
];

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function EditarPropietarioPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();

  const propietarioExistente =
    propietariosMock.find((p) => p.id === id) ??
    (["3", "4", "5"].includes(id) ? propietariosMock[0] : null);

  if (!propietarioExistente) {
    notFound();
  }

  const [guardando, setGuardando] = useState(false);
  const [formData, setFormData] = useState({
    tipoIdentificacion: propietarioExistente.tipoIdentificacion,
    identificacion: propietarioExistente.identificacion,
    nombre: propietarioExistente.nombre,
    telefono: propietarioExistente.telefono,
    telefonoSecundario: propietarioExistente.telefonoSecundario,
    email: propietarioExistente.email,
    ciudad: propietarioExistente.ciudad,
    direccion: propietarioExistente.direccion,
    estado: propietarioExistente.estado,
    observaciones: propietarioExistente.observaciones,
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGuardando(true);

    // Simulación de actualización hasta conectar Server Action / Prisma
    setTimeout(() => {
      console.log("Propietario actualizado:", { id, ...formData });
      setGuardando(false);
      router.push(`/propietarios/${id}`);
    }, 500);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Editar Propietario · ${propietarioExistente.codigo}`}
        description={`Actualiza la información personal, de contacto y facturación de ${propietarioExistente.nombre}.`}
      >
        <Link
          href={`/propietarios/${id}`}
          className={cn(ButtonVariants({ variant: "outline" }), "gap-2")}
        >
          <ArrowLeft className="size-4" />
          Volver a la ficha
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
                  <Label
                    htmlFor="identificacion"
                    className="flex items-center gap-1.5"
                  >
                    <IdCard className="size-3.5 text-muted-foreground" />
                    Número de identificación <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="identificacion"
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
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ciudad">Ciudad / Sector</Label>
                  <Input
                    id="ciudad"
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
                    value={formData.observaciones}
                    onChange={(e) =>
                      handleChange("observaciones", e.target.value)
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Tarjeta de confirmación */}
            <Card className="border-teal-500/20 bg-teal-500/[0.03] shadow-xs">
              <CardContent className="space-y-3 pt-6">
                <p className="text-xs text-muted-foreground">
                  Los datos actualizados se aplicarán en el directorio{" "}
                  <span className="font-mono font-semibold text-foreground">
                    {propietarioExistente.codigo}
                  </span>{" "}
                  y en las próximas facturas emitidas.
                </p>

                <div className="flex flex-col gap-2 pt-2">
                  <Button
                    type="submit"
                    disabled={guardando}
                    className="w-full gap-2 bg-teal-600 text-white hover:bg-teal-700"
                  >
                    <Save className="size-4" />
                    {guardando ? "Guardando cambios..." : "Guardar cambios"}
                  </Button>

                  <Link
                    href={`/propietarios/${id}`}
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