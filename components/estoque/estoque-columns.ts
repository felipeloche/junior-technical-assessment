"use client";

import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { Estoque } from "@/hooks/use-estoque";

export const estoqueColumns: ColumnDef<Estoque>[] = [
  {
    accessorKey: "produtos.nome",
    header: "Produto",
    cell: ({ row }) => row.original.produtos.nome,
  },
  {
    accessorKey: "produtos.sku",
    header: "SKU",
    cell: ({ row }) => row.original.produtos.sku,
  },
  {
    accessorKey: "produtos.categorias.nome",
    header: "Categoria",
    cell: ({ row }) => row.original.produtos.categorias?.nome || "-",
  },
  {
    accessorKey: "quantidade",
    header: "Quantidade",
  },
  {
    accessorKey: "produtos.estoque_minimo",
    header: "Estoque Mínimo",
    cell: ({ row }) => row.original.produtos.estoque_minimo ?? "-",
  },
  {
    accessorKey: "atualizado_em",
    header: "Última Atualização",
    cell: ({ row }) => {
      const date = new Date(row.getValue("atualizado_em"));
      return format(date, "dd/MM/yyyy HH:mm");
    },
  },
];
