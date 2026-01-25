"use client";

import { useState, useMemo } from "react";
import { useMovimentacoes } from "@/hooks/use-estoque";
import { useProdutos } from "@/hooks/use-produtos";
import { DataTable } from "@/components/custom/data-table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { movimentacaoColumns } from "@/components/estoque/movimentacao-columns";
import { MovimentacaoAddModal } from "@/components/estoque/movimentacao-add-modal";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DatePicker } from "@/components/ui/date-picker";

export function MovimentacoesView() {
  const { data: movimentacoes, isLoading, isError, error } = useMovimentacoes();
  const { data: produtos } = useProdutos();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchValue, setSearchValue] = useState<string>("");
  const [tipoFilter, setTipoFilter] = useState<string>("todos");
  const [produtoFilter, setProdutoFilter] = useState<string>("todos");
  const [dataInicio, setDataInicio] = useState<Date | undefined>();
  const [dataFim, setDataFim] = useState<Date | undefined>();

  const movimentacoesFiltradas = useMemo(() => {
    if (!movimentacoes) return [];

    return movimentacoes.filter((mov) => {
      // Filtro por tipo
      if (tipoFilter !== "todos" && mov.tipo !== tipoFilter) {
        return false;
      }

      // Filtro por produto
      if (produtoFilter !== "todos" && mov.produto_id.toString() !== produtoFilter) {
        return false;
      }

      // Filtro por período
      if (dataInicio || dataFim) {
        const movData = new Date(mov.criado_em || "");
        
        if (dataInicio) {
          const inicio = new Date(dataInicio);
          inicio.setHours(0, 0, 0, 0);
          if (movData < inicio) return false;
        }

        if (dataFim) {
          const fim = new Date(dataFim);
          fim.setHours(23, 59, 59, 999);
          if (movData > fim) return false;
        }
      }

      return true;
    });
  }, [movimentacoes, tipoFilter, produtoFilter, dataInicio, dataFim]);

  if (isError) {
    return (
      <div className="text-red-500">
        Error: {error?.message || "Failed to load movimentacoes."}
      </div>
    );
  }

  return (
    <>
      <DataTable
        columns={movimentacaoColumns}
        data={movimentacoesFiltradas || []}
        isLoading={isLoading}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        searchComponent={
          <Input 
            placeholder="Buscar por produto..." 
            className="max-w-sm"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        }
        filterComponent={
          <div className="flex gap-2 items-center">
            <Select value={tipoFilter} onValueChange={setTipoFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent position="popper" side="bottom" align="start">
                <SelectItem value="todos">Todos os tipos</SelectItem>
                <SelectItem value="entrada">Entrada</SelectItem>
                <SelectItem value="saida">Saída</SelectItem>
              </SelectContent>
            </Select>

            <Select value={produtoFilter} onValueChange={setProdutoFilter}>
              <SelectTrigger className="w-[170px]">
                <SelectValue placeholder="Produto" />
              </SelectTrigger>
              <SelectContent position="popper" side="bottom" align="start">
                <SelectItem value="todos">Todos os produtos</SelectItem>
                {produtos?.map((produto) => (
                  <SelectItem key={produto.id.toString()} value={produto.id.toString()}>
                    {produto.nome}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex gap-2 items-center">
              <DatePicker
                date={dataInicio}
                onDateChange={setDataInicio}
                placeholder="Data início"
              />
              <span className="text-sm text-muted-foreground">até</span>
              <DatePicker
                date={dataFim}
                onDateChange={setDataFim}
                placeholder="Data fim"
              />
            </div>
          </div>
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
