-- CreateEnum
CREATE TYPE "RolUsuario" AS ENUM ('Administrador', 'Veterinario', 'Recepcion');

-- CreateEnum
CREATE TYPE "TipoIdentificacion" AS ENUM ('Cedula', 'Ruc', 'Pasaporte');

-- CreateEnum
CREATE TYPE "Especie" AS ENUM ('Perro', 'Gato', 'Otro');

-- CreateEnum
CREATE TYPE "Sexo" AS ENUM ('Macho', 'Hembra');

-- CreateEnum
CREATE TYPE "EstadoEsterilizacion" AS ENUM ('Si', 'No', 'Desconocido');

-- CreateEnum
CREATE TYPE "EstadoPaciente" AS ENUM ('Activo', 'En_Tratamiento', 'Inactivo');

-- CreateEnum
CREATE TYPE "TipoAtencion" AS ENUM ('Consulta_General', 'Vacunacion', 'Control', 'Cirugia', 'Emergencia');

-- CreateEnum
CREATE TYPE "EstadoCita" AS ENUM ('Programada', 'Confirmada', 'En_Consulta', 'Completada', 'Cancelada', 'No_Asistio');

-- CreateEnum
CREATE TYPE "CategoriaProducto" AS ENUM ('Medicamentos', 'Vacunas', 'Alimentos', 'Insumos');

-- CreateEnum
CREATE TYPE "EstadoFactura" AS ENUM ('Pagada', 'Pendiente', 'Anulada');

-- CreateEnum
CREATE TYPE "MetodoPago" AS ENUM ('Efectivo', 'Tarjeta', 'Transferencia', 'Por_Definir');

-- CreateTable
CREATE TABLE "usuarios" (
    "id" TEXT NOT NULL,
    "authUserId" UUID,
    "codigo" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "identificacion" TEXT,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT,
    "telefono" TEXT NOT NULL,
    "rol" "RolUsuario" NOT NULL DEFAULT 'Veterinario',
    "especialidad" TEXT,
    "registroProfesional" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "ultimoAcceso" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "propietarios" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "tipoIdentificacion" "TipoIdentificacion" NOT NULL DEFAULT 'Cedula',
    "identificacion" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "telefono" TEXT NOT NULL,
    "telefonoSecundario" TEXT,
    "email" TEXT NOT NULL,
    "ciudad" TEXT,
    "direccion" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "observaciones" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "propietarios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pacientes" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "especie" "Especie" NOT NULL DEFAULT 'Perro',
    "raza" TEXT NOT NULL,
    "sexo" "Sexo" NOT NULL DEFAULT 'Macho',
    "esterilizado" "EstadoEsterilizacion" NOT NULL DEFAULT 'No',
    "fechaNacimiento" TIMESTAMP(3),
    "pesoActual" DECIMAL(6,2) NOT NULL,
    "color" TEXT,
    "microchip" TEXT,
    "estado" "EstadoPaciente" NOT NULL DEFAULT 'Activo',
    "alergias" TEXT,
    "observaciones" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "propietarioId" TEXT NOT NULL,

    CONSTRAINT "pacientes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "citas" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "fechaHora" TIMESTAMP(3) NOT NULL,
    "duracionMinutos" INTEGER NOT NULL DEFAULT 30,
    "tipoAtencion" "TipoAtencion" NOT NULL DEFAULT 'Consulta_General',
    "estado" "EstadoCita" NOT NULL DEFAULT 'Programada',
    "motivo" TEXT NOT NULL,
    "notas" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "pacienteId" TEXT NOT NULL,
    "veterinarioId" TEXT NOT NULL,

    CONSTRAINT "citas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "consultas_clinicas" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "fechaAtencion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tipoAtencion" "TipoAtencion" NOT NULL DEFAULT 'Consulta_General',
    "peso" DECIMAL(6,2) NOT NULL,
    "temperatura" DECIMAL(4,1) NOT NULL,
    "frecuenciaCardiaca" INTEGER,
    "frecuenciaRespiratoria" INTEGER,
    "motivo" TEXT NOT NULL,
    "anamnesis" TEXT,
    "examenFisico" TEXT,
    "diagnostico" TEXT NOT NULL,
    "indicacionesGenerales" TEXT,
    "proximoControl" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "pacienteId" TEXT NOT NULL,
    "veterinarioId" TEXT NOT NULL,
    "citaId" TEXT,

    CONSTRAINT "consultas_clinicas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "prescripcion_items" (
    "id" TEXT NOT NULL,
    "medicamento" TEXT NOT NULL,
    "dosis" TEXT NOT NULL,
    "frecuencia" TEXT NOT NULL,
    "duracion" TEXT NOT NULL,
    "consultaId" TEXT NOT NULL,

    CONSTRAINT "prescripcion_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "productos_inventario" (
    "id" TEXT NOT NULL,
    "sku" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "categoria" "CategoriaProducto" NOT NULL DEFAULT 'Medicamentos',
    "presentacion" TEXT NOT NULL,
    "laboratorio" TEXT,
    "lote" TEXT,
    "fechaVencimiento" TIMESTAMP(3),
    "stockActual" INTEGER NOT NULL DEFAULT 0,
    "stockMinimo" INTEGER NOT NULL DEFAULT 5,
    "precioCosto" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "precioVenta" DECIMAL(10,2) NOT NULL,
    "aplicaIva" BOOLEAN NOT NULL DEFAULT false,
    "requiereRefrigeracion" BOOLEAN NOT NULL DEFAULT false,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "observaciones" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "productos_inventario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "facturas" (
    "id" TEXT NOT NULL,
    "numero" TEXT NOT NULL,
    "claveAcceso" TEXT,
    "fechaEmision" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "estado" "EstadoFactura" NOT NULL DEFAULT 'Pagada',
    "metodoPago" "MetodoPago" NOT NULL DEFAULT 'Efectivo',
    "referenciaPago" TEXT,
    "subtotal15" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "subtotal0" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "valorIva" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "total" DECIMAL(10,2) NOT NULL,
    "observaciones" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "propietarioId" TEXT NOT NULL,
    "pacienteId" TEXT,
    "emitidoPorId" TEXT NOT NULL,

    CONSTRAINT "facturas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "detalle_facturas" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "cantidad" INTEGER NOT NULL,
    "precioUnitario" DECIMAL(10,2) NOT NULL,
    "gravaIva" BOOLEAN NOT NULL DEFAULT true,
    "subtotal" DECIMAL(10,2) NOT NULL,
    "facturaId" TEXT NOT NULL,
    "productoId" TEXT,

    CONSTRAINT "detalle_facturas_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_authUserId_key" ON "usuarios"("authUserId");

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_codigo_key" ON "usuarios"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_identificacion_key" ON "usuarios"("identificacion");

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_email_key" ON "usuarios"("email");

-- CreateIndex
CREATE UNIQUE INDEX "propietarios_codigo_key" ON "propietarios"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "propietarios_identificacion_key" ON "propietarios"("identificacion");

-- CreateIndex
CREATE INDEX "propietarios_nombre_idx" ON "propietarios"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "pacientes_codigo_key" ON "pacientes"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "pacientes_microchip_key" ON "pacientes"("microchip");

-- CreateIndex
CREATE INDEX "pacientes_propietarioId_idx" ON "pacientes"("propietarioId");

-- CreateIndex
CREATE INDEX "pacientes_nombre_idx" ON "pacientes"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "citas_codigo_key" ON "citas"("codigo");

-- CreateIndex
CREATE INDEX "citas_fechaHora_idx" ON "citas"("fechaHora");

-- CreateIndex
CREATE INDEX "citas_pacienteId_idx" ON "citas"("pacienteId");

-- CreateIndex
CREATE INDEX "citas_veterinarioId_idx" ON "citas"("veterinarioId");

-- CreateIndex
CREATE UNIQUE INDEX "consultas_clinicas_codigo_key" ON "consultas_clinicas"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "consultas_clinicas_citaId_key" ON "consultas_clinicas"("citaId");

-- CreateIndex
CREATE INDEX "consultas_clinicas_pacienteId_idx" ON "consultas_clinicas"("pacienteId");

-- CreateIndex
CREATE INDEX "consultas_clinicas_fechaAtencion_idx" ON "consultas_clinicas"("fechaAtencion");

-- CreateIndex
CREATE INDEX "prescripcion_items_consultaId_idx" ON "prescripcion_items"("consultaId");

-- CreateIndex
CREATE UNIQUE INDEX "productos_inventario_sku_key" ON "productos_inventario"("sku");

-- CreateIndex
CREATE INDEX "productos_inventario_categoria_idx" ON "productos_inventario"("categoria");

-- CreateIndex
CREATE INDEX "productos_inventario_nombre_idx" ON "productos_inventario"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "facturas_numero_key" ON "facturas"("numero");

-- CreateIndex
CREATE UNIQUE INDEX "facturas_claveAcceso_key" ON "facturas"("claveAcceso");

-- CreateIndex
CREATE INDEX "facturas_propietarioId_idx" ON "facturas"("propietarioId");

-- CreateIndex
CREATE INDEX "facturas_fechaEmision_idx" ON "facturas"("fechaEmision");

-- CreateIndex
CREATE INDEX "detalle_facturas_facturaId_idx" ON "detalle_facturas"("facturaId");

-- AddForeignKey
ALTER TABLE "pacientes" ADD CONSTRAINT "pacientes_propietarioId_fkey" FOREIGN KEY ("propietarioId") REFERENCES "propietarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "citas" ADD CONSTRAINT "citas_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES "pacientes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "citas" ADD CONSTRAINT "citas_veterinarioId_fkey" FOREIGN KEY ("veterinarioId") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "consultas_clinicas" ADD CONSTRAINT "consultas_clinicas_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES "pacientes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "consultas_clinicas" ADD CONSTRAINT "consultas_clinicas_veterinarioId_fkey" FOREIGN KEY ("veterinarioId") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "consultas_clinicas" ADD CONSTRAINT "consultas_clinicas_citaId_fkey" FOREIGN KEY ("citaId") REFERENCES "citas"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prescripcion_items" ADD CONSTRAINT "prescripcion_items_consultaId_fkey" FOREIGN KEY ("consultaId") REFERENCES "consultas_clinicas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "facturas" ADD CONSTRAINT "facturas_propietarioId_fkey" FOREIGN KEY ("propietarioId") REFERENCES "propietarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "facturas" ADD CONSTRAINT "facturas_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES "pacientes"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "facturas" ADD CONSTRAINT "facturas_emitidoPorId_fkey" FOREIGN KEY ("emitidoPorId") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "detalle_facturas" ADD CONSTRAINT "detalle_facturas_facturaId_fkey" FOREIGN KEY ("facturaId") REFERENCES "facturas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "detalle_facturas" ADD CONSTRAINT "detalle_facturas_productoId_fkey" FOREIGN KEY ("productoId") REFERENCES "productos_inventario"("id") ON DELETE SET NULL ON UPDATE CASCADE;
