"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export const toggleUsuarioEstado = async (id: string, activoActual: boolean) => {
  try {
    const usuario = await prisma.usuario.update({
      where: { id },
      data: { activo: !activoActual },
      select: { id: true, activo: true },
    });

    revalidatePath("/usuarios");
    revalidatePath(`/usuarios/${id}`);

    return { ok: true, usuario };
  } catch (error) {
    console.error("Error cambiando estado del usuario:", error);
    return {
      ok: false,
      message: "No se pudo actualizar el estado del usuario.",
    };
  }
};