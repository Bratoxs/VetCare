"use server";

import { prisma } from "@/lib/prisma";

export const getUsuariosPagination = async () => {
  try {
    const users = await prisma.usuario.findMany({
      orderBy: { createdAt: "asc" },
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

    return users;
  } catch (error) {
    console.error("Error fetching usuarios pagination:", error);
    return [];
  }
};