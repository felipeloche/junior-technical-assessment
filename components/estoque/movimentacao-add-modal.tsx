"use client";

import * as z from "zod";
import { useCreateMovimentacao, createMovimentacaoSchema } from "@/hooks/use-estoque";
import { useProdutos } from "@/hooks/use-produtos";
import { BaseModal } from "@/components/custom/base-modal";
import { DynamicForm } from "@/components/custom/dynamic-form";
import { toast } from "sonner";

export function MovimentacaoAddModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const createMovimentacaoMutation = useCreateMovimentacao();
  const { data: produtos } = useProdutos();

  const produtosOptions = produtos?.map((produto) => ({
    value: produto.id,
    label: `${produto.nome} (${produto.sku})`,
  })) || [];

  const formFields = [
    {
      name: "produto_id" as const,
      label: "Produto",
      placeholder: "Selecione um produto",
      component: "select" as const,
      options: produtosOptions,
    },
    {
      name: "tipo" as const,
      label: "Tipo",
      placeholder: "Selecione o tipo",
      component: "select" as const,
      options: [
        { value: "entrada", label: "Entrada" },
        { value: "saida", label: "Saída" },
      ],
    },
    {
      name: "quantidade" as const,
      label: "Quantidade",
      placeholder: "Digite a quantidade",
      component: "input" as const,
      type: "number" as const,
    },
  ];

  const handleSubmit = (data: z.infer<typeof createMovimentacaoSchema>) => {
    createMovimentacaoMutation.mutate(data, {
      onSuccess: () => {
        toast.success("Movimentação criada com sucesso!");
        onClose();
      },
      onError: (error) => {
        toast.error(`Erro ao criar movimentação: ${error.message}`);
      },
    });
  };

  return (
    <BaseModal
      title="Nova Movimentação"
      description="Preencha os detalhes para registrar uma movimentação de estoque."
      isOpen={isOpen}
      onClose={onClose}
    >
      <DynamicForm
        schema={createMovimentacaoSchema}
        onSubmit={handleSubmit}
        defaultValues={{ produto_id: "", tipo: "entrada" as const, quantidade: 1 }}
        fields={formFields}
        submitButtonText="Criar Movimentação"
        isSubmitting={createMovimentacaoMutation.isPending}
      />
    </BaseModal>
  );
}
