import { cn } from "@/lib/utils";

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={cn(
        "border-t px-4 py-3 text-xs text-muted-foreground",
        className
      )}
    >
      <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
        <p>
          © {currentYear}{" "}
          <span className="font-heading font-semibold text-foreground">
            VetCare
          </span>
          . Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}