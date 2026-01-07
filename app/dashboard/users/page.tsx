"use client";

import { User, Users, Mail, Phone, Calendar } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/ui/table";

const usersData = [
  {
    id: 1,
    name: "João Silva",
    email: "joao.silva@jeolog.com.br",
    role: "Administrador",
    status: "Ativo",
    lastLogin: "2024-01-15",
  },
  {
    id: 2,
    name: "Maria Santos",
    email: "maria.santos@jeolog.com.br",
    role: "Gerente",
    status: "Ativo",
    lastLogin: "2024-01-14",
  },
  {
    id: 3,
    name: "Pedro Oliveira",
    email: "pedro.oliveira@jeolog.com.br",
    role: "Operador",
    status: "Inativo",
    lastLogin: "2024-01-10",
  },
];

export default function UsersPage() {
  return (
    <div className="flex h-full flex-1 flex-col">
      <div className="border-b bg-background/95 p-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 lg:p-6 animate-in">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold lg:text-2xl tracking-tight">
            Gerenciamento de Usuários
          </h1>
          <p className="text-muted-foreground text-sm mt-2">
            Gerencie usuários, permissões e acessos ao sistema
          </p>
        </div>
      </div>
      <div className="flex-1 p-4 lg:p-6">
        <div className="grid gap-4 md:grid-cols-3 mb-6">
          <Card className="transition-all hover:shadow-md">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total de Usuários
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{usersData.length}</div>
              <p className="text-xs text-muted-foreground">
                Todos os usuários cadastrados
              </p>
            </CardContent>
          </Card>
          <Card className="transition-all hover:shadow-md">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Usuários Ativos</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {usersData.filter((u) => u.status === "Ativo").length}
              </div>
              <p className="text-xs text-muted-foreground">
                Usuários ativos no sistema
              </p>
            </CardContent>
          </Card>
          <Card className="transition-all hover:shadow-md">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Usuários Inativos</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {usersData.filter((u) => u.status === "Inativo").length}
              </div>
              <p className="text-xs text-muted-foreground">
                Usuários inativos no sistema
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="transition-all hover:shadow-md">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Lista de Usuários</CardTitle>
                <CardDescription>
                  Visualize e gerencie todos os usuários do sistema
                </CardDescription>
              </div>
              <Button>
                <User className="mr-2 h-4 w-4" />
                Adicionar Usuário
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Função</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Último Acesso</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {usersData.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{user.role}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            user.status === "Ativo" ? "default" : "secondary"
                          }
                        >
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {new Date(user.lastLogin).toLocaleDateString("pt-BR")}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          Editar
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
