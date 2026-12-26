"use server";

import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { RolUsuario } from "@/interfaces/usuario.interface";

const DEFAULT_PASSWORD = process.env.DEFAULT_USER_PASSWORD || "VetCare2026!";

export interface CreateUsuarioInput {
  nombre: string;
  identificacion: string;
  telefono: string;
  email: string;
  rol: RolUsuario;
  especialidad?: string | null;
  registroProfesional?: string | null;
}

export const createUsuario = async (data: CreateUsuarioInput) => {
  try {
    const emailNormalizado = data.email.trim().toLowerCase();
    const identificacionNormalizada = data.identificacion.trim();

    const existeIdentificacion = await prisma.usuario.findUnique({
      where: { identificacion: identificacionNormalizada },
    });

    if (existeIdentificacion) {
      return {
        ok: false,
        message: "Ya existe un usuario registrado con ese número de cédula.",
      };
    }

    const existeEmail = await prisma.usuario.findUnique({
      where: { email: emailNormalizado },
    });

    if (existeEmail) {
      return {
        ok: false,
        message: "Ya existe un usuario registrado con ese correo electrónico.",
      };
    }

    // Generar código correlativo automático (USR-001, USR-002, ...)
    const ultimoUsuario = await prisma.usuario.findFirst({
      orderBy: { createdAt: "desc" },
      select: { codigo: true },
    });

    let siguienteNumero = 1;
    if (ultimoUsuario?.codigo) {
      const partes = ultimoUsuario.codigo.split("-");
      const num = parseInt(partes[1] ?? "0", 10);
      if (!isNaN(num)) siguienteNumero = num + 1;
    }

    const codigo = `USR-${String(siguienteNumero).padStart(3, "0")}`;
    const passwordHash = await bcrypt.hash(DEFAULT_PASSWORD, 10);

    const usuario = await prisma.usuario.create({
      data: {
        codigo,
        nombre: data.nombre.trim(),
        identificacion: data.identificacion.trim(),
        telefono: data.telefono.trim(),
        email: emailNormalizado,
        passwordHash,
        rol: data.rol,
        especialidad:
          data.rol === "Recepcion" ? null : data.especialidad?.trim() || null,
        registroProfesional:
          data.rol === "Recepcion"
            ? null
            : data.registroProfesional?.trim() || null,
        activo: true,
      },
      select: {
        id: true,
        codigo: true,
        nombre: true,
        email: true,
        rol: true,
      },
    });

    revalidatePath("/usuarios");
    return { ok: true, usuario };
  } catch (error) {
    console.error("Error creando usuario:", error);
    return {
      ok: false,
      message:
        "No se pudo crear el usuario. Verifica que la cédula o correo no estén duplicados.",
    };
  }
};