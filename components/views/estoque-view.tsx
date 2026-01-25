"use client";

import { useState, useMemo } from "react";
import { useEstoque } from "@/hooks/use-estoque";
import { useCategories } from "@/hooks/use-categorias";
import { DataTable } from "@/components/custom/data-table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { estoqueColumns } from "@/components/estoque/estoque-columns";
import { MovimentacaoAddModal } from "@/components/estoque/movimentacao-add-modal";

export function EstoqueView() {
  const { data: estoque, isLoading, isError, error } = useEstoque();
  const { data: categorias } = useCategories();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchValue, setSearchValue] = useState<string>("");

  // Filtros
  const [categoriaFilter, setCategoriaFilter] = useState<string>("todos");
  const [statusFilter, setStatusFilter] = useState<string>("todos");

  // Filtrar estoque
  const estoqueFiltrado = useMemo(() => {
    if (!estoque) return [];

    return estoque.filter((item) => {
      // Filtro por categoria
      if (categoriaFilter !== "todos" && item.produtos.categorias?.id !== categoriaFilter) {
        return false;
      }

      // Filtro por status de quantidade
      if (statusFilter !== "todos") {
        const quantidade = item.quantidade ?? 0;
        const minimo = item.produtos.estoque_minimo ?? 0;

        if (statusFilter === "zerado") {
          if (quantidade !== 0) return false;
        } else if (statusFilter === "baixo") {
          if (quantidade === 0 || quantidade >= minimo || minimo === 0) return false;
        } else if (statusFilter === "normal") {
          if (minimo === 0) {
            if (quantidade === 0) return false;
          } else {
            if (quantidade < minimo) return false;
          }
        }
      }

      return true;
    });
  }, [estoque, categoriaFilter, statusFilter]);

  if (isError) {
    return (
      <div className="text-red-500">
        Error: {error?.message || "Failed to load estoque."}
      </div>
    );
  }

  const filterComponent = (
    <div className="flex gap-2 items-center">
      <span className="text-sm text-muted-foreground">Filtros:</span>

      <Select value={categoriaFilter} onValueChange={setCategoriaFilter}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Todas categorias" />
        </SelectTrigger>
        <SelectContent position="popper" side="bottom" align="start">
          <SelectItem value="todos">Todas categorias</SelectItem>
          {categorias?.map((cat) => (
            <SelectItem key={cat.id} value={cat.id}>
              {cat.nome}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={statusFilter} onValueChange={setStatusFilter}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Status: Todos" />
        </SelectTrigger>
        <SelectContent position="popper" side="bottom" align="start">
          <SelectItem value="todos">Status: Todos</SelectItem>
          <SelectItem value="zerado">Status: Zerado</SelectItem>
          <SelectItem value="baixo">Status: Baixo</SelectItem>
          <SelectItem value="normal">Status: Normal</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );

  return (
    <>
      <DataTable
        columns={estoqueColumns}
        data={estoqueFiltrado}
        isLoading={isLoading}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        filterComponent={filterComponent}
        searchComponent={
          <Input 
            placeholder="Buscar por produto ou SKU..." 
            className="max-w-sm"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        }
        actionButtons={[
          <Button key="new-movimentacao" onClick={() => setIsAddModalOpen(true)}>
            Nova Movimentação
          </Button>,
        ]}
      />

      <MovimentacaoAddModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </>
  );
}
