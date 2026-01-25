"use client";

import { useState, useMemo } from "react";
import { useProdutos, Produto } from "@/hooks/use-produtos";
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
import { produtoColumns } from "@/components/produtos/produto-columns";
import { AddProductModal } from "@/components/produtos/produto-add-modal";
import { EditProductModal } from "@/components/produtos/produto-edit-modal";
import { DeleteProductDialog } from "@/components/produtos/produto-delete-dialog";

export function ProdutosView() {
  const { data: produtos, isLoading, isError, error } = useProdutos();
  const { data: categorias } = useCategories();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Produto | null>(null);
  const [productIdToDelete, setProductIdToDelete] = useState<string | null>(
    null,
  );
  const [searchValue, setSearchValue] = useState<string>("");

  // Filtros
  const [categoriaFilter, setCategoriaFilter] = useState<string>("todos");
  const [marcaFilter, setMarcaFilter] = useState<string>("todos");

  const handleEdit = (id: string) => {
    const productToEdit = produtos?.find((prod) => prod.id === id);
    if (productToEdit) {
      setSelectedProduct(productToEdit);
      setIsEditModalOpen(true);
    }
  };

  const handleDelete = (id: string) => {
    setProductIdToDelete(id);
    setIsDeleteModalOpen(true);
  };

  // Extrair marcas únicas
  const marcasUnicas = useMemo(() => {
    if (!produtos) return [];
    const marcas = new Set(produtos.map((p) => p.marca).filter(Boolean));
    return Array.from(marcas) as string[];
  }, [produtos]);

  // Filtrar produtos
  const produtosFiltrados = useMemo(() => {
    if (!produtos) return [];

    return produtos.filter((produto) => {
      // Filtro por categoria
      if (categoriaFilter !== "todos" && produto.categoria_id !== categoriaFilter) {
        return false;
      }

      // Filtro por marca
      if (marcaFilter !== "todos" && produto.marca !== marcaFilter) {
        return false;
      }

      return true;
    });
  }, [produtos, categoriaFilter, marcaFilter]);

  if (isError) {
    return (
      <div className="text-red-500">
        Error: {error?.message || "Failed to load products."}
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

      <Select value={marcaFilter} onValueChange={setMarcaFilter}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Todas marcas" />
        </SelectTrigger>
        <SelectContent position="popper" side="bottom" align="start">
          <SelectItem value="todos">Todas marcas</SelectItem>
          {marcasUnicas.map((marca) => (
            <SelectItem key={marca} value={marca}>
              {marca}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  return (
    <>
      <DataTable
        columns={produtoColumns}
        data={produtosFiltrados}
        onEdit={handleEdit}
        onDelete={handleDelete}
        isLoading={isLoading}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        filterComponent={filterComponent}
        searchComponent={
          <Input 
            placeholder="Buscar por nome ou SKU..." 
            className="max-w-sm"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        }
        actionButtons={[
          <Button key="new-product" onClick={() => setIsAddModalOpen(true)}>
            Novo Produto
          </Button>,
        ]}
      />

      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
      <EditProductModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        product={selectedProduct}
      />
      <DeleteProductDialog
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        productId={productIdToDelete}
      />
    </>
  );
}
