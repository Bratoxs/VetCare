// Para rutas fuera de (vet), ej. errores antes del login

import Link from "next/link";
import Image from "next/image";
import { LayoutDashboard } from "lucide-react";
import { fontHeading } from "@/config/fonts";
import { ButtonVariants } from "@/components";
import { cn } from "@/lib/utils";

export default function GlobalNotFound() {
  return (
    <div className="flex min-h-screen w-full flex-col-reverse items-center justify-center gap-4 px-4 sm:gap-6 md:flex-row md:gap-12 md:px-6 md:py-12">
      {/* Columna de texto y acción */}
      <div className="flex max-w-md flex-col items-center text-center md:items-start md:text-left">
        <span className="mb-2 inline-flex items-center rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-medium text-teal-600 dark:text-teal-400">
          Error 404 • Página o registro no encontrado
        </span>

        <h1
          className={cn(
            fontHeading.className,
            "bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-6xl font-extrabold tracking-tight text-transparent sm:text-7xl md:text-8xl"
          )}
        >
          404
        </h1>

        <h2 className="mt-1 text-xl font-semibold tracking-tight text-foreground sm:text-2xl md:mt-2">
          No encontramos lo que buscas
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:mt-3">
          Es posible que la dirección sea incorrecta, que la página haya cambiado
          de ubicación o que el registro clínico haya sido eliminado.
        </p>

        <div className="mt-5 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center sm:gap-3 md:mt-6">
          <Link
            href="/dashboard"
            className={cn(
              ButtonVariants({ variant: "default" }),
              "gap-2 bg-teal-600 text-white hover:bg-teal-700"
            )}
          >
            <LayoutDashboard className="size-4" />
            Ir al Dashboard
          </Link>
        </div>
      </div>

      {/* Columna de ilustración: compacta en móvil, grande en escritorio */}
      <div className="flex w-full max-w-[180px] justify-center sm:max-w-[240px] md:max-w-md">
        <Image
          src="/images/404-not-found.png"
          alt="Ilustración de página o registro no encontrado"
          width={420}
          height={420}
          priority
          className="h-auto w-full object-contain"
        />
      </div>
    </div>
  );
}