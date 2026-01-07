"use client";

import * as React from "react";
import { Button } from "@/app/components/ui/button";
import { Separator } from "@/app/components/ui/separator";
import { SidebarTrigger } from "@/app/components/ui/sidebar";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { Badge } from "@/app/components/ui/badge";
import { usePathname } from "next/navigation";
import { IconCircleFilled } from "@tabler/icons-react";

const ROUTE_TITLES: Record<string, string> = {
  "/": "JEOLOG CONTROL TOWER",
  "/dashboard": "DASHBOARD",
  "/dashboard/trucks": "FROTA",
  "/dashboard/users": "USUÁRIOS",
  "/dashboard/documents": "DOCUMENTOS",
  "/dashboard/settings": "CONFIGURAÇÕES",
};

export function SiteHeader() {
  const pathname = usePathname();
  const pageTitle = ROUTE_TITLES[pathname] || "Página não encontrada";
  const [currentDate, setCurrentDate] = React.useState("");

  React.useEffect(() => {
    const date = new Date();
    const monthNames = [
      "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
      "Jul", "Ago", "Set", "Out", "Nov", "Dez"
    ];
    setCurrentDate(
      `${date.getDate()}/${monthNames[date.getMonth()]}/${date.getFullYear()}`
    );
  }, []);

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) sticky top-0 z-40">
      <div className="flex w-full items-center gap-1 px-3 sm:px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1 shrink-0" />

        <Separator
          orientation="vertical"
          className="mx-1 sm:mx-2 data-[orientation=vertical]:h-4 shrink-0 hidden sm:block"
        />

        <div className="flex flex-col gap-0.5 min-w-0 flex-1">
          <h1 className="text-sm sm:text-base font-semibold tracking-tight truncate">{pageTitle}</h1>
          {pathname === "/" && (
            <div className="hidden lg:flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
              <span>Monitoramento em Tempo Real</span>
              <span>•</span>
              <span>68 Veículos Ativos</span>
              <span>•</span>
              <span>{currentDate}</span>
            </div>
          )}
        </div>

        <div className="ml-auto flex items-center gap-1 sm:gap-2 shrink-0">
          {pathname === "/" && (
            <Badge variant="outline" className="hidden md:flex items-center gap-1.5">
              <IconCircleFilled className="size-2 fill-green-500 text-green-500" />
              <span className="text-xs">SISTEMA ONLINE</span>
            </Badge>
          )}
          <ThemeToggle />
          <Button variant="ghost" asChild size="sm" className="hidden lg:flex">
            <a
              href="https://www.jeolog.com.br"
              target="_blank"
              rel="noopener noreferrer"
            >
              Jeolog transportes
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
