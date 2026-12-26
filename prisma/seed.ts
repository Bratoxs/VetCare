import "dotenv/config";
import { PrismaClient, RolUsuario } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import bcrypt from "bcryptjs";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("Falta la variable de entorno DATABASE_URL en el archivo .env");
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Iniciando seed de VetCare...");

  const passwordHash = await bcrypt.hash("Admin1234*", 10);

  const admin = await prisma.usuario.upsert({
    where: { email: "admin@vetcare.com" },
    update: {},
    create: {
      codigo: "USR-001",
      nombre: "Dr. Marco Bravo",
      identificacion: "1718492031",
      email: "admin@vetcare.com",
      passwordHash,
      telefono: "0991234567",
      rol: RolUsuario.Administrador,
      especialidad: "Medicina Interna y Cirugía",
      registroProfesional: "Reg. SENESCYT 1005-14",
      activo: true,
    },
  });

  console.log("Usuario administrador listo:", {
    id: admin.id,
    codigo: admin.codigo,
    nombre: admin.nombre,
    email: admin.email,
    rol: admin.rol,
  });
}

main()
  .catch((error) => {
    console.error("Error ejecutando el seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });