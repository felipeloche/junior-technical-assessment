"use client";

import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { Movimentacao } from "@/hooks/use-estoque";

export const movimentacaoColumns: ColumnDef<Movimentacao>[] = [
  {
    accessorKey: "criado_em",
    header: "Data",
    cell: ({ row }) => {
      const date = new Date(row.getValue("criado_em"));
      return format(date, "dd/MM/yyyy HH:mm");
    },
  },
  {
    accessorKey: "produtos.nome",
    header: "Produto",
    cell: ({ row }) => row.original.produtos.nome,
  },
  {
    accessorKey: "tipo",
    header: "Tipo",
    cell: ({ row }) => {
      const tipo = row.getValue("tipo") as string;
      const isEntrada = tipo === "entrada";
      return (
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            isEntrada
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {isEntrada ? "Entrada" : "Saída"}
        </span>
      );
    },
  },
  {
    accessorKey: "quantidade",
    header: "Quantidade",
  },
];
