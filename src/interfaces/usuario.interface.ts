export type RolUsuario = "Administrador" | "Veterinario" | "Recepcion";

export interface Usuario {
  id: string;
  codigo: string;
  nombre: string;
  identificacion?: string | null;
  email: string;
  telefono: string;
  rol: RolUsuario;
  especialidad?: string | null;
  registroProfesional?: string | null;
  activo: boolean;
  ultimoAcceso?: Date | string | null;
  createdAt?: Date | string;
}