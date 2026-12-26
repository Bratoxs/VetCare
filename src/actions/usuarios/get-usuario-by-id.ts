"use server";

import { prisma } from "@/lib/prisma";

export const getUsuarioById = async (id: string) => {
  try {
    const usuario = await prisma.usuario.findUnique({
      where: { id },
      select: {
        id: true,
        codigo: true,
        nombre: true,
        identificacion: true,
        email: true,
        telefono: true,
        rol: true,
        especialidad: true,
        registroProfesional: true,
        activo: true,
        ultimoAcceso: true,
        createdAt: true,
      },
    });

    return usuario;
  } catch (error) {
    console.error("Error obteniendo usuario por ID:", error);
    return null;
  }
};