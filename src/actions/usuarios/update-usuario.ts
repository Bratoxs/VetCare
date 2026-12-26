"use server";

import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { RolUsuario } from "@/interfaces/usuario.interface";

export interface UpdateUsuarioInput {
  id: string;
  nombre: string;
  identificacion?: string | null;
  telefono: string;
  email: string;
  nuevaPassword?: string;
  rol: RolUsuario;
  especialidad?: string | null;
  registroProfesional?: string | null;
  activo: boolean;
}

export const updateUsuario = async (data: UpdateUsuarioInput) => {
  try {
    const dataToUpdate: {
      nombre: string;
      identificacion: string | null;
      telefono: string;
      email: string;
      rol: RolUsuario;
      especialidad: string | null;
      registroProfesional: string | null;
      activo: boolean;
      passwordHash?: string;
    } = {
      nombre: data.nombre.trim(),
      identificacion: data.identificacion?.trim() || null,
      telefono: data.telefono.trim(),
      email: data.email.trim().toLowerCase(),
      rol: data.rol,
      especialidad:
        data.rol === "Recepcion" ? null : data.especialidad?.trim() || null,
      registroProfesional:
        data.rol === "Recepcion"
          ? null
          : data.registroProfesional?.trim() || null,
      activo: data.activo,
    };

    if (data.nuevaPassword && data.nuevaPassword.trim().length > 0) {
      dataToUpdate.passwordHash = await bcrypt.hash(
        data.nuevaPassword.trim(),
        10
      );
    }

    const usuario = await prisma.usuario.update({
      where: { id: data.id },
      data: dataToUpdate,
    });

    revalidatePath("/usuarios");
    revalidatePath(`/usuarios/${data.id}`);
    revalidatePath(`/usuarios/editar/${data.id}`);

    return { ok: true, usuario };
  } catch (error) {
    console.error("Error actualizando usuario:", error);
    return {
      ok: false,
      message:
        "No se pudo actualizar el usuario. Verifica que el correo o cédula no estén duplicados.",
    };
  }
};