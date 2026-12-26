import {
  AppSidebar,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
  UserAvatar,
  ThemeToggle,
  Footer
} from "@/components";

export default function VetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center justify-between border-b px-4">
          <SidebarTrigger className="z-50 rounded-full border border-slate-200 bg-white p-1 text-slate-500 shadow-sm transition-colors hover:text-[#0d9488] dark:border-slate-800 dark:bg-slate-900" />
          
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <UserAvatar
              name="Dr. Marco Bravo"
              role="Veterinario"
            />
          </div>
        </header>

        <main className="flex flex-1 flex-col gap-4 p-4">
          {children}
        </main>

        <Footer />
      </SidebarInset>
    </SidebarProvider>
  );
}