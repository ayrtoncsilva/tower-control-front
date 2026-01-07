"use client";

import * as React from "react";
import { IconSearch } from "@tabler/icons-react";
import { Input } from "@/app/components/ui/input";
import { DataTable } from "@/app/components/data-table";

const trucksData = [
  {
    id: 1,
    header: "ABC-1234",
    type: "João Silva",
    status: "Done",
    target: "150",
    limit: "180",
    reviewer: "95%",
  },
  {
    id: 2,
    header: "DEF-5678",
    type: "Maria Santos",
    status: "In Progress",
    target: "200",
    limit: "220",
    reviewer: "85%",
  },
  {
    id: 3,
    header: "GHI-9012",
    type: "Pedro Oliveira",
    status: "Done",
    target: "180",
    limit: "200",
    reviewer: "105%",
  },
  {
    id: 4,
    header: "JKL-3456",
    type: "Ana Costa",
    status: "In Progress",
    target: "220",
    limit: "250",
    reviewer: "88%",
  },
  {
    id: 5,
    header: "MNO-7890",
    type: "Carlos Mendes",
    status: "Done",
    target: "190",
    limit: "210",
    reviewer: "110%",
  },
];

export default function TrucksPage() {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [filteredData, setFilteredData] = React.useState(trucksData);

  React.useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredData(trucksData);
      return;
    }

    const filtered = trucksData.filter(
      (truck) =>
        truck.header.toLowerCase().includes(searchTerm.toLowerCase()) ||
        truck.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        truck.status.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredData(filtered);
  }, [searchTerm]);

  return (
    <div className="flex h-full flex-1 flex-col overflow-hidden">
      <div className="border-b bg-background/95 p-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 sm:p-6 animate-in shrink-0">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-lg sm:text-xl lg:text-2xl font-semibold tracking-tight">
              Frota Jeolog Transportes
            </h1>
            <p className="text-muted-foreground text-xs sm:text-sm mt-2">
              Acompanhe a frota de caminhões e veículos de carga da Frota Jeolog
              Transportes e gerencie as informações
            </p>
          </div>
          
          <div className="relative w-full max-w-md">
            <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <Input
              type="search"
              placeholder="Buscar por placa, motorista ou status..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 w-full"
            />
          </div>
        </div>
      </div>
      <div className="flex-1 @container/main overflow-auto">
        <DataTable data={filteredData} />
      </div>
    </div>
  );
}
