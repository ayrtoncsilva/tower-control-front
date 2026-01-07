import { AppSidebar } from "@/app/components/app-sidebar";
import { ChartAreaInteractive } from "@/app/components/chart-area-interactive";
import { SectionCards } from "@/app/components/section-cards";
import { SiteHeader } from "@/app/components/site-header";
import { SidebarInset, SidebarProvider } from "@/app/components/ui/sidebar";

import data from "./data.json";

export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="@container/main flex flex-1 flex-col gap-2 overflow-auto">
            <div className="flex flex-col gap-6 py-4 sm:py-6 md:gap-8 md:py-8 animate-in">
              <SectionCards />
              <div className="px-4 sm:px-6 animate-slide-up">
                <ChartAreaInteractive />
              </div>
             {/*  <DataTable data={data} /> */}
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
